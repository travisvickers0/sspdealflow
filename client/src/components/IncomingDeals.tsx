import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Building2, Camera, Check, ChevronDown, ImagePlus, Inbox, Loader2, RefreshCw, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

async function request(url: string, method = "GET", data?: unknown) {
  const response = await fetch(url, {method, headers: {"Content-Type":"application/json"}, body:data === undefined ? undefined : JSON.stringify(data)});
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(response.status===401?"Your sign-in expired. Sign in again to see the queue.":response.status===403?"This account isn't an admin.":result.error || result.message || "Request failed");
  return result;
}

type Field = { key: string; label: string; kind?: "money" | "number" | "date"; step?: string; required?: boolean; span?: 2 };
const SECTIONS: { title: string; fields: Field[] }[] = [
  { title: "Location", fields: [
    { key: "address", label: "Street address", required: true, span: 2 },
    { key: "city", label: "City", required: true },
    { key: "state", label: "State", required: true },
    { key: "zip", label: "Zip", required: true },
    { key: "closingDate", label: "Closing date", kind: "date", required: true },
  ]},
  { title: "Numbers", fields: [
    { key: "purchasePrice", label: "Purchase price", kind: "money", required: true },
    { key: "bpoValue", label: "Comparable sale estimate", kind: "money", required: true },
    { key: "estimatedEquity", label: "Estimated equity (sale estimate − purchase)", kind: "money", required: true },
    { key: "rehabBudget", label: "Rehab budget", kind: "money" },
    { key: "holdPeriodMonths", label: "Hold period (months)", kind: "number" },
  ]},
  { title: "Property", fields: [
    { key: "beds", label: "Beds", kind: "number", required: true },
    { key: "baths", label: "Baths", kind: "number", step: "0.5", required: true },
    { key: "squareFeet", label: "Square feet", kind: "number", required: true },
  ]},
];
const REQUIRED = SECTIONS.flatMap(s => s.fields.filter(f => f.required));
const blank = (v: unknown) => v === undefined || v === null || v === "";

/** What still blocks Publish, in the words on screen. */
function missing(draft: Record<string, any>): string[] {
  const out = REQUIRED.filter(f => blank(draft[f.key])).map(f => f.label);
  if (!draft.mainPhotoUrl) out.unshift("Main photo");
  return out;
}

/** Equity is the comparable sale estimate minus the purchase price, as on Add Property. Recomputed when either changes. */
function withEquity(d: Record<string, any>, changed: string): Record<string, any> {
  if ((changed === "purchasePrice" || changed === "bpoValue") && !blank(d.purchasePrice) && !blank(d.bpoValue))
    return { ...d, estimatedEquity: Math.max(0, Number(d.bpoValue) - Number(d.purchasePrice)) };
  return d;
}

const DEAL_TYPE: Record<string, string> = { HUD: "HUD", REO: "REO", AUCTION: "Auction", OFF_MARKET: "Off market" };
const received = (iso: string) => { try { return format(new Date(iso), "MMM d, yyyy"); } catch { return ""; } };

export function IncomingDeals() {
  const client=useQueryClient();
  const {data:rows=[],isLoading,error}=useQuery({queryKey:["incoming-deals"],queryFn:()=>request("/api/admin/incoming-deals")});
  const [view,setView]=useState<"pending"|"published">("pending");
  const [selected,setSelected]=useState<any>(null);
  const [draft,setDraft]=useState<Record<string,any>>({});
  const [busy,setBusy]=useState<string|null>(null);
  const [message,setMessage]=useState<{text:string;tone:"ok"|"error"}|null>(null);

  const pending=useMemo(()=>rows.filter((r:any)=>!r.property_id),[rows]);
  const published=useMemo(()=>rows.filter((r:any)=>r.property_id),[rows]);
  const shown=view==="pending"?pending:published;

  function open(row:any){
    if(selected?.id===row.id){setSelected(null);return;}
    setSelected(row);setDraft(row.draft||{});setMessage(null);
  }
  async function save(publish=false) {
    setBusy(publish?"publish":"save");setMessage(null);
    try {
      await request(`/api/admin/incoming-deals/${selected.id}`,"PUT",draft);
      if(publish) await request(`/api/admin/incoming-deals/${selected.id}/publish`,"POST");
      await client.invalidateQueries({queryKey:["incoming-deals"]});
      await client.invalidateQueries({queryKey:["properties"]});
      if(publish){setSelected(null);setMessage({text:`Published ${draft.address||"the deal"} to the Marketplace.`,tone:"ok"});}
      else setMessage({text:"Draft saved. It stays private until you publish.",tone:"ok"});
    }catch(e){setMessage({text:(e as Error).message,tone:"error"});}finally{setBusy(null);}
  }
  async function pull() {
    setBusy("pull");setMessage(null);
    try {
      // Keep anything typed so far; the pull only fills blank fields.
      await request(`/api/admin/incoming-deals/${selected.id}`,"PUT",draft);
      const result=await request(`/api/admin/incoming-deals/${selected.id}/pull`,"POST");
      setDraft(result.draft);
      const labels=Object.fromEntries(SECTIONS.flatMap(s=>s.fields).map(f=>[f.key,f.label.toLowerCase()]));
      const filled=result.filled.filter((f:string)=>f!=="photos").map((f:string)=>labels[f]||f);
      const parts=[result.photosAdded?`${result.photosAdded} photo${result.photosAdded===1?"":"s"} added`:"no new photos"];
      if(filled.length)parts.push(`filled ${filled.join(", ")}`);
      if(result.photosSkipped)parts.push(`${result.photosSkipped} skipped (not JPEG, PNG or WebP, or over 10 MB)`);
      setMessage({text:`Pulled from SSP HQ: ${parts.join("; ")}.`,tone:"ok"});
      await client.invalidateQueries({queryKey:["incoming-deals"]});
    }catch(e){setMessage({text:(e as Error).message,tone:"error"});}finally{setBusy(null);}
  }
  async function upload(files: FileList | null) {
    if(!files?.length)return;setBusy("upload");setMessage(null);
    try {
      const urls:string[]=[];
      for(const file of Array.from(files)){
        const form=new FormData();form.append("file",file);
        const response=await fetch("/api/admin/upload/photo",{method:"POST",body:form});
        const data=await response.json();if(!response.ok)throw new Error(data.error||"Photo upload failed");urls.push(data.url);
      }
      setDraft(d=>({...d,mainPhotoUrl:d.mainPhotoUrl||urls[0],galleryPhotoUrls:[...(d.galleryPhotoUrls||[]),...urls.filter(u=>u!==(d.mainPhotoUrl||urls[0]))]}));
    }catch(e){setMessage({text:(e as Error).message,tone:"error"});}finally{setBusy(null);}
  }
  function makeMain(url:string){
    setDraft(d=>{const all=[d.mainPhotoUrl,...(d.galleryPhotoUrls||[])].filter(Boolean);return {...d,mainPhotoUrl:url,galleryPhotoUrls:all.filter((u:string)=>u!==url)};});
  }
  function removePhoto(url:string){
    setDraft(d=>{const all=[d.mainPhotoUrl,...(d.galleryPhotoUrls||[])].filter((u:string)=>u&&u!==url);return {...d,mainPhotoUrl:all[0]??null,galleryPhotoUrls:all.slice(1)};});
  }

  const notice=message&&<div role="status" className={`rounded-lg border px-4 py-3 text-sm ${message.tone==="ok"?"border-[rgba(34,197,94,0.3)] bg-[rgba(34,197,94,0.08)] text-[var(--green-hex)]":"border-[rgba(232,67,45,0.35)] bg-[var(--accent-muted)] text-[var(--accent-hex)]"}`}>{message.text}</div>;

  const photos=[draft.mainPhotoUrl,...(draft.galleryPhotoUrls||[])].filter(Boolean) as string[];
  const todo=missing(draft);

  const editor=selected&&<form onSubmit={e=>{e.preventDefault();void save();}} className="border-t border-[var(--line)] bg-[var(--surface-hex)] p-5 md:p-6 space-y-6">
    <div className="flex flex-col gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface-2-hex)] p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <div className="text-sm font-semibold text-[var(--text-primary)]">Fill this deal from SSP HQ</div>
        <div className="text-xs text-[var(--text-tertiary)]">Copies photos, address, closing date, purchase price and target sale price. Only blank fields are filled. Nothing is published.</div>
      </div>
      <Button type="button" disabled={!!busy} onClick={()=>void pull()} className="shrink-0 bg-[var(--accent-hex)] text-white border-[var(--accent-hex)] hover:bg-[var(--accent-hover-hex)]">
        {busy==="pull"?<Loader2 className="mr-2 h-4 w-4 animate-spin"/>:<RefreshCw className="mr-2 h-4 w-4"/>}Pull from SSP HQ
      </Button>
    </div>
    {notice}

    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">Photos · {photos.length}</h4>
        <label className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--line)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${busy?"pointer-events-none opacity-50":""}`}>
          {busy==="upload"?<Loader2 className="h-3.5 w-3.5 animate-spin"/>:<ImagePlus className="h-3.5 w-3.5"/>}Add photos
          <input className="hidden" disabled={!!busy} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>{void upload(e.target.files);e.target.value="";}}/>
        </label>
      </div>
      {photos.length?<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{photos.map((url,i)=><div key={url} className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface-3-hex)]">
        <img src={url} alt={i===0?"Main photo":"Gallery photo"} className="h-full w-full object-cover"/>
        {i===0&&<span className="absolute left-2 top-2 rounded bg-[var(--accent-hex)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">Main</span>}
        <div className="absolute inset-x-0 bottom-0 flex justify-end gap-1 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
          {i!==0&&<button type="button" title="Make main photo" onClick={()=>makeMain(url)} className="rounded bg-black/60 p-1 text-white hover:bg-black"><Star className="h-3.5 w-3.5"/></button>}
          <button type="button" title="Remove from this draft" onClick={()=>removePhoto(url)} className="rounded bg-black/60 p-1 text-white hover:bg-black"><X className="h-3.5 w-3.5"/></button>
        </div>
      </div>)}</div>
      :<div className="flex items-center gap-3 rounded-lg border border-dashed border-[var(--line)] px-4 py-6 text-sm text-[var(--text-tertiary)]"><Camera className="h-5 w-5"/>No photos yet. Pull from SSP HQ or add them here.</div>}
    </section>

    {SECTIONS.map(section=><section key={section.title} className="space-y-3">
      <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">{section.title}</h4>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{section.fields.map(f=><div key={f.key} className={`space-y-1.5 ${f.span===2?"sm:col-span-2":""}`}>
        <Label htmlFor={`incoming-${f.key}`} className="text-xs text-[var(--text-secondary)]">{f.label}{f.required&&<span className="text-[var(--accent-hex)]"> *</span>}</Label>
        <div className="relative">
          {f.kind==="money"&&<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--text-tertiary)]">$</span>}
          <Input id={`incoming-${f.key}`} disabled={!!busy} className={f.kind==="money"?"pl-6":""}
            type={f.kind==="money"||f.kind==="number"?"number":f.kind==="date"?"date":"text"}
            min={f.kind==="money"||f.kind==="number"?0:undefined} step={f.step||"1"}
            value={draft[f.key]??""}
            onChange={e=>{const v=e.target.value;setDraft(d=>withEquity({...d,[f.key]:f.kind==="money"||f.kind==="number"?(v===""?undefined:Number(v)):v},f.key));}}/>
        </div>
      </div>)}</div>
    </section>)}

    <section className="space-y-1.5">
      <Label htmlFor="incoming-description" className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">Description</Label>
      <Textarea id="incoming-description" disabled={!!busy} rows={4} value={draft.description??""} onChange={e=>setDraft(d=>({...d,description:e.target.value}))} placeholder="What investors should know about this house."/>
    </section>

    <div className="flex flex-col gap-4 border-t border-[var(--line)] pt-5 md:flex-row md:items-center md:justify-between">
      <div className="text-xs text-[var(--text-tertiary)]">
        {todo.length?<>Before publishing, add: <span className="text-[var(--text-secondary)]">{todo.join(", ")}</span></>
          :<span className="inline-flex items-center gap-1.5 text-[var(--green-hex)]"><Check className="h-3.5 w-3.5"/>Ready to publish</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="ghost" disabled={!!busy} onClick={()=>setSelected(null)}>Close</Button>
        <Button type="submit" variant="outline" disabled={!!busy}>{busy==="save"&&<Loader2 className="mr-2 h-4 w-4 animate-spin"/>}Save draft</Button>
        <Button type="button" disabled={!!busy||todo.length>0} onClick={()=>void save(true)} className="bg-[var(--accent-hex)] text-white border-[var(--accent-hex)] hover:bg-[var(--accent-hover-hex)]">
          {busy==="publish"&&<Loader2 className="mr-2 h-4 w-4 animate-spin"/>}Publish to Marketplace
        </Button>
      </div>
    </div>
  </form>;

  return <section className="space-y-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-hex)] p-5 md:p-7 text-[var(--text-primary)]">
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">Incoming Deals</h2>
        <p className="mt-1 text-sm text-[var(--text-tertiary)]">New Leads from SSP HQ wait here. They stay private until you publish, and no deal-alert emails go out.</p>
      </div>
      <div className="inline-flex rounded-lg border border-[var(--line)] bg-[var(--surface-2-hex)] p-1">
        {([["pending","Pending",pending.length],["published","Published",published.length]] as const).map(([key,label,n])=>
          <button key={key} type="button" onClick={()=>{setView(key);setSelected(null);}}
            className={`rounded-md px-3 py-1.5 text-sm transition-colors ${view===key?"bg-[var(--surface-3-hex)] text-[var(--text-primary)]":"text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"}`}>
            {label} <span className="ml-1 font-mono text-xs opacity-70">{n}</span>
          </button>)}
      </div>
    </div>

    {!selected&&notice}

    {isLoading?<div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-[var(--text-tertiary)]"/></div>
    :error?<p role="alert" className="text-sm text-[var(--accent-hex)]">Unable to load incoming deals: {(error as Error).message}</p>
    :!shown.length?<div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[var(--line)] py-14 text-center">
      <Inbox className="h-8 w-8 text-[var(--text-tertiary)]"/>
      <p className="text-sm text-[var(--text-secondary)]">{view==="pending"?"Nothing waiting for review.":"Nothing published from the queue yet."}</p>
      {view==="pending"&&<p className="text-xs text-[var(--text-tertiary)]">New Leads created in SSP HQ show up here automatically.</p>}
    </div>
    :<div className="space-y-3">{shown.map((row:any)=>{
      const d=row.draft||{};const isOpen=selected?.id===row.id;
      const thumb=isOpen?draft.mainPhotoUrl:d.mainPhotoUrl;
      const count=[d.mainPhotoUrl,...(d.galleryPhotoUrls||[])].filter(Boolean).length;
      const left=missing(isOpen?draft:d).length;
      const street=d.address||row.payload.street||row.payload.address;
      const place=[d.city||row.payload.city,d.state||row.payload.state,d.zip||row.payload.zip].filter(Boolean).join(", ");
      return <div key={row.id} className={`overflow-hidden rounded-xl border bg-[var(--surface-2-hex)] transition-colors ${isOpen?"border-[var(--accent-hex)]":"border-[var(--line)] hover:border-[var(--line-light)]"}`}>
        <button type="button" disabled={!!row.property_id||!!busy} onClick={()=>open(row)} aria-expanded={isOpen}
          className="flex w-full items-center gap-4 p-4 text-left disabled:cursor-default">
          {thumb?<img src={thumb} alt="" className="h-16 w-20 shrink-0 rounded-lg object-cover"/>
            :<div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-3-hex)]"><Building2 className="h-6 w-6 text-[var(--text-tertiary)]"/></div>}
          <div className="min-w-0 flex-1">
            <div className="truncate font-medium text-[var(--text-primary)]">{street}</div>
            <div className="truncate text-sm text-[var(--text-tertiary)]">{place}</div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-tertiary)]">
              {row.payload.dealType&&<span>{DEAL_TYPE[row.payload.dealType]||row.payload.dealType}</span>}
              <span>Received {received(row.created_at)}</span>
              <span className="inline-flex items-center gap-1"><Camera className="h-3 w-3"/>{count}</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            {row.property_id
              ?<Badge className="bg-[rgba(34,197,94,0.15)] text-[var(--green-hex)] hover:bg-[rgba(34,197,94,0.15)]">Published</Badge>
              :left
                ?<Badge className="bg-[rgba(245,158,11,0.15)] text-amber-400 hover:bg-[rgba(245,158,11,0.15)]">{left} to fill</Badge>
                :<Badge className="bg-[rgba(34,197,94,0.15)] text-[var(--green-hex)] hover:bg-[rgba(34,197,94,0.15)]">Ready</Badge>}
            {!row.property_id&&<ChevronDown className={`h-5 w-5 text-[var(--text-tertiary)] transition-transform ${isOpen?"rotate-180":""}`}/>}
          </div>
        </button>
        {isOpen&&editor}
      </div>;
    })}</div>}
  </section>;
}
