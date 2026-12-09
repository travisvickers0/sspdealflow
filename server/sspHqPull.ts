import { createHmac } from "crypto";
import { z } from "zod";

/**
 * "Pull from SSP HQ" for the Incoming Deals queue: reads a queued deal's photos and a few details
 * from the SSP HQ dashboard's signed, read-only marketplace feed. Pure helpers live here; the route
 * is in incomingDeals.ts.
 *
 * SSP HQ answers only for deals it already sent to this queue, and only these fields. Photos are
 * copied into this site's own storage so public pages never link into the dashboard.
 */

export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export const feedDeal = z.object({
  sourceProjectId: z.string().uuid(),
  address: z.string().max(500).nullable(),
  city: z.string().max(100).nullable(),
  state: z.string().max(50).nullable(),
  zip: z.string().max(20).nullable(),
  closingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  purchasePrice: z.number().int().positive().nullable(),
  targetSalePrice: z.number().int().positive().nullable(),
  photos: z.array(z.object({ id: z.string().regex(/^[a-f0-9]{24}$/), cover: z.boolean() })).max(30),
}).strict();
export type FeedDeal = z.infer<typeof feedDeal>;

/** The SSP HQ origin, from SSP_HQ_ORIGIN. HTTPS only, no path. */
export function sspHqOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") return null;
    return url.origin;
  } catch { return null; }
}

export function feedPath(sourceProjectId: string, photoId?: string): string {
  const base = `/api/marketplace-feed/projects/${encodeURIComponent(sourceProjectId)}`;
  return photoId ? `${base}/photos/${encodeURIComponent(photoId)}` : base;
}

/** Same secret as lead delivery: hex HMAC-SHA256 of `${timestamp}.GET ${path}`. */
export function signedGetHeaders(secret: string, path: string, now = Date.now()) {
  const timestamp = String(Math.floor(now / 1000));
  return {
    "x-ssp-timestamp": timestamp,
    "x-ssp-signature": createHmac("sha256", secret).update(`${timestamp}.GET ${path}`).digest("hex"),
  };
}

const blank = (v: unknown) => v === undefined || v === null || v === "";

/**
 * Fills the draft from SSP HQ without overwriting anything already typed in, and adds newly
 * copied photos. The SSP HQ cover becomes the main photo when the draft has none.
 * Target sale price fills the "comparable sale estimate" (bpoValue).
 */
export function mergeDraft(
  draft: Record<string, any>,
  deal: FeedDeal,
  newPhotos: { url: string; cover: boolean }[],
): { draft: Record<string, any>; filled: string[] } {
  const next: Record<string, any> = { ...draft };
  const filled: string[] = [];
  const fill = (field: string, value: unknown) => {
    if (blank(next[field]) && !blank(value)) { next[field] = value; filled.push(field); }
  };
  fill("address", deal.address);
  fill("city", deal.city);
  fill("state", deal.state);
  fill("zip", deal.zip);
  fill("closingDate", deal.closingDate);
  fill("purchasePrice", deal.purchasePrice);
  fill("bpoValue", deal.targetSalePrice);
  // Estimated equity = comparable sale estimate - purchase price, the same rule as Add Property.
  if (!blank(next.purchasePrice) && !blank(next.bpoValue)) fill("estimatedEquity", Math.max(0, Number(next.bpoValue) - Number(next.purchasePrice)));

  const existing = new Set([next.mainPhotoUrl, ...(next.galleryPhotoUrls || [])].filter(Boolean));
  const fresh = newPhotos.filter((p) => !existing.has(p.url));
  const ordered = [...fresh.filter((p) => p.cover), ...fresh.filter((p) => !p.cover)].map((p) => p.url);
  if (ordered.length) {
    if (!next.mainPhotoUrl) next.mainPhotoUrl = ordered.shift();
    next.galleryPhotoUrls = [...(next.galleryPhotoUrls || []), ...ordered];
    filled.push("photos");
  }
  return { draft: next, filled };
}
