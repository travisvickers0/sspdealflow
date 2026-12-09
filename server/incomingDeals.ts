import type { Express } from "express";
import { createHmac, timingSafeEqual } from "crypto";
import { z } from "zod";
import { sql } from "drizzle-orm";
import { db } from "./db";
import { properties, insertPropertySchema } from "@shared/schema";
import { isAdmin } from "./replitAuth";
import { ObjectStorageService } from "./objectStorage";
import { feedDeal, feedPath, mergeDraft, MAX_PHOTO_BYTES, PHOTO_TYPES, signedGetHeaders, sspHqOrigin } from "./sspHqPull";

class PullError extends Error {}
class PublishError extends Error {}

async function sspHqGet(origin: string, secret: string, path: string) {
  try {
    return await fetch(origin + path, { headers: signedGetHeaders(secret, path), redirect: "error", signal: AbortSignal.timeout(20_000) });
  } catch { throw new PullError("Couldn't reach SSP HQ. Try again in a minute."); }
}

const intake = z.object({
  source: z.literal("ssp-dashboard"), eventId: z.string().uuid(), eventType: z.literal("lead.created"),
  sourceProjectId: z.string().uuid(), createdAt: z.string().datetime(), status: z.literal("LEAD"),
  address: z.string().min(1).max(500), street: z.string().max(300).optional(),
  city: z.string().max(100).optional(), state: z.string().max(50).optional(), zip: z.string().max(20).optional(),
  dealType: z.enum(["HUD", "REO", "AUCTION", "OFF_MARKET"]),
  origin: z.enum(["manual", "bulk", "tracked_bid"]),
  confirmedWon: z.boolean().optional(),
}).strict().refine(v => v.origin !== "tracked_bid" || v.confirmedWon === true, "Bid-origin projects require a confirmed win");

/** Creates the queue table and its later columns if they are missing. Safe to run any time. */
async function ensureIncomingDealsTable() {
  await db.execute(sql`CREATE TABLE IF NOT EXISTS incoming_deals (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(), source text NOT NULL, source_project_id uuid NOT NULL,
    event_id uuid UNIQUE NOT NULL, payload jsonb NOT NULL, draft jsonb NOT NULL DEFAULT '{}',
    property_id varchar UNIQUE, created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(), UNIQUE(source, source_project_id))`);
  // Which SSP HQ photos were already copied here (SSP HQ photo id -> this site's URL).
  await db.execute(sql`ALTER TABLE incoming_deals ADD COLUMN IF NOT EXISTS pulled_photos jsonb NOT NULL DEFAULT '{}'::jsonb`);
}

export async function registerIncomingDeals(app: Express) {
  let windowStart=Date.now(), requests=0;
  await ensureIncomingDealsTable();
  app.post("/api/integrations/ssp-dashboard/leads", async (req, res) => {
    if(Date.now()-windowStart>60000){windowStart=Date.now();requests=0;}
    if(++requests>120){res.set("Retry-After","60");return res.status(429).json({error:"Retry later"});}
    const secret = process.env.SSP_DASHBOARD_WEBHOOK_SECRET;
    if (!secret) return res.status(503).json({ error: "Intake is not configured" });
    const timestamp = req.get("x-ssp-timestamp") || "";
    const signature = req.get("x-ssp-signature") || "";
    if (!/^\d{10}$/.test(timestamp) || Math.abs(Date.now()/1000 - Number(timestamp)) > 300 || !/^[a-f0-9]{64}$/.test(signature))
      return res.status(401).json({ error: "Invalid signature" });
    const raw = req.rawBody;
    if (!Buffer.isBuffer(raw) || raw.length > 16384) return res.status(413).json({ error: "Payload too large" });
    const expected = createHmac("sha256", secret).update(timestamp + ".").update(raw).digest();
    if (!timingSafeEqual(expected, Buffer.from(signature, "hex"))) return res.status(401).json({ error: "Invalid signature" });
    const parsed = intake.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid lead event", issues: parsed.error.issues });
    const p = parsed.data;
    try {
      const result = await db.execute(sql`INSERT INTO incoming_deals(source, source_project_id, event_id, payload, draft)
        VALUES (${p.source}, ${p.sourceProjectId}, ${p.eventId}, ${JSON.stringify(p)}::jsonb,
        ${JSON.stringify({address:p.street || p.address,city:p.city || "",state:p.state || "",zip:p.zip || ""})}::jsonb)
        ON CONFLICT DO NOTHING RETURNING id`);
      const row = result.rows[0] || (await db.execute(sql`SELECT id FROM incoming_deals WHERE source=${p.source} AND source_project_id=${p.sourceProjectId}`)).rows[0];
      if (!row) return res.status(409).json({ error: "Event ID belongs to another project" });
      res.status(result.rows.length ? 201 : 200).json({ id: row.id, duplicate: !result.rows.length });
    } catch { res.status(500).json({ error: "Intake failed; retry delivery" }); }
  });
  app.get("/api/admin/incoming-deals", isAdmin, async (_req, res) => {
    res.set("Cache-Control","private, no-store");
    const load=async()=>(await db.execute(sql`SELECT * FROM incoming_deals ORDER BY created_at DESC`)).rows;
    try { res.json(await load()); }
    catch(first) {
      // A deploy-time migration can drop the table or a column the app adds at startup. Re-create and retry once.
      console.error("Incoming deals load failed; repairing table", first);
      try { await ensureIncomingDealsTable(); res.json(await load()); }
      catch(error) {
        console.error("Incoming deals load failed after repair", error);
        const code=(error as {code?:string})?.code;
        res.status(500).json({error:`Unable to load the queue${code?` (database error ${code})`:""}. Check the deployment logs.`});
      }
    }
  });
  app.put("/api/admin/incoming-deals/:id", isAdmin, async (req,res) => {
    const parsed=insertPropertySchema.partial().safeParse(req.body);
    if (!parsed.success || !z.string().uuid().safeParse(req.params.id).success) return res.status(400).json({error:"Invalid draft"});
    try {
      const result=await db.execute(sql`UPDATE incoming_deals SET draft=${JSON.stringify(parsed.data)}::jsonb, updated_at=now()
        WHERE id=${req.params.id}::uuid AND property_id IS NULL RETURNING id`);
      res.status(result.rows.length?200:409).json({saved:!!result.rows.length});
    } catch { res.status(500).json({error:"Unable to save draft"}); }
  });
  // Copies the deal's photos and details from SSP HQ into the private draft. Never publishes.
  app.post("/api/admin/incoming-deals/:id/pull", isAdmin, async (req,res) => {
    res.set("Cache-Control","private, no-store");
    if (!z.string().uuid().safeParse(req.params.id).success) return res.status(400).json({error:"Invalid queue ID"});
    const origin=sspHqOrigin(process.env.SSP_HQ_ORIGIN), secret=process.env.SSP_DASHBOARD_WEBHOOK_SECRET;
    if (!origin || !secret) return res.status(503).json({error:"Pulling from SSP HQ isn't set up yet. Add SSP_HQ_ORIGIN and SSP_DASHBOARD_WEBHOOK_SECRET in Replit Secrets."});
    try {
      const row=(await db.execute(sql`SELECT * FROM incoming_deals WHERE id=${req.params.id}::uuid`)).rows[0] as any;
      if (!row) return res.status(404).json({error:"Draft not found"});
      if (row.property_id) return res.status(409).json({error:"Already published"});
      const response=await sspHqGet(origin, secret, feedPath(row.source_project_id));
      if (response.status===404) throw new PullError("SSP HQ doesn't have this deal, or pulling is switched off there.");
      if (!response.ok) throw new PullError(`SSP HQ answered ${response.status}. Check that both apps use the same secret.`);
      const parsed=feedDeal.safeParse(await response.json().catch(()=>null));
      if (!parsed.success || parsed.data.sourceProjectId!==row.source_project_id) throw new PullError("SSP HQ sent something unexpected.");
      const deal=parsed.data;
      const pulled:Record<string,string>={...(row.pulled_photos||{})};
      const copied:{id:string;url:string;cover:boolean}[]=[];
      let skipped=0;
      const store=new ObjectStorageService();
      for (const photo of deal.photos) {
        if (pulled[photo.id]) continue;
        const image=await sspHqGet(origin, secret, feedPath(row.source_project_id, photo.id));
        const type=(image.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
        const size=Number(image.headers.get("content-length")||0);
        if (!image.ok || !PHOTO_TYPES.has(type) || size>MAX_PHOTO_BYTES) { skipped++; await image.body?.cancel(); continue; }
        const bytes=Buffer.from(await image.arrayBuffer());
        if (!bytes.length || bytes.length>MAX_PHOTO_BYTES) { skipped++; continue; }
        copied.push({id:photo.id,url:await store.uploadBuffer(bytes,"photos",type),cover:photo.cover});
      }
      const result=await db.transaction(async tx => {
        const current=(await tx.execute(sql`SELECT draft, pulled_photos, property_id FROM incoming_deals WHERE id=${req.params.id}::uuid FOR UPDATE`)).rows[0] as any;
        if (!current || current.property_id) throw new PullError("Already published");
        const map:Record<string,string>={...(current.pulled_photos||{})};
        const fresh=copied.filter(p=>!map[p.id]);
        for (const p of fresh) map[p.id]=p.url;
        const merged=mergeDraft(current.draft||{}, deal, fresh);
        await tx.execute(sql`UPDATE incoming_deals SET draft=${JSON.stringify(merged.draft)}::jsonb, pulled_photos=${JSON.stringify(map)}::jsonb, updated_at=now() WHERE id=${req.params.id}::uuid`);
        return {draft:merged.draft, filled:merged.filled, photosAdded:fresh.length};
      });
      res.json({...result, photosSkipped:skipped});
    } catch(error) {
      if (error instanceof PullError) return res.status(502).json({error:error.message});
      console.error("SSP HQ pull failed", error);
      res.status(500).json({error:"Pull failed; the draft was not changed."});
    }
  });
  app.post("/api/admin/incoming-deals/:id/publish", isAdmin, async (req,res) => {
    if (!z.string().uuid().safeParse(req.params.id).success) return res.status(400).json({error:"Invalid queue ID"});
    try {
      const result=await db.transaction(async tx => {
        const row=(await tx.execute(sql`SELECT * FROM incoming_deals WHERE id=${req.params.id}::uuid FOR UPDATE`)).rows[0];
        if (!row) throw new Error("Draft not found");
        if (row.property_id) return {id:row.property_id};
        // New listings go up as Available unless the draft says otherwise.
        const parsed=insertPropertySchema.safeParse({status:"AVAILABLE",...(row.draft as object)});
        if (!parsed.success) {
          const fields=Array.from(new Set(parsed.error.issues.map(i=>String(i.path[0]??"")).filter(Boolean)));
          throw new PublishError(`Fix these fields before publishing: ${fields.join(", ")}`);
        }
        if (!parsed.data.mainPhotoUrl || !parsed.data.address || !parsed.data.city || !parsed.data.state || !parsed.data.zip || !parsed.data.closingDate)
          throw new PublishError("A photo, complete address, and closing date are required");
        const [property]=await tx.insert(properties).values(parsed.data).returning();
        await tx.execute(sql`UPDATE incoming_deals SET property_id=${property.id},updated_at=now() WHERE id=${req.params.id}::uuid`);
        return {id:property.id};
      });
      res.json(result);
    } catch(error) {
      const message=error instanceof Error ? error.message : "";
      res.status(400).json({error:error instanceof PublishError||message==="Draft not found"?message:"Publish failed; draft remains private. Check required fields and try again."});
    }
  });
}
