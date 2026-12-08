import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

async function request(url: string, method = "GET", data?: unknown) {
  const response = await fetch(url, {method, headers: {"Content-Type":"application/json"}, body:data === undefined ? undefined : JSON.stringify(data)});
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Request failed");
  return result;
}
const fields = ["address","city","state","zip","purchasePrice","estimatedEquity","beds","baths","squareFeet","closingDate","bpoValue","rehabBudget","holdPeriodMonths","description"] as const;
const numeric = new Set(["purchasePrice","estimatedEquity","beds","baths","squareFeet","bpoValue","rehabBudget","holdPeriodMonths"]);
export function IncomingDeals() {
  const client=useQueryClient();
  const {data:rows=[],isLoading,error}=useQuery({queryKey:["incoming-deals"],queryFn:()=>request("/api/admin/incoming-deals")});
  const [selected,setSelected]=useState<any>(null);
  const [draft,setDraft]=useState<Record<string,any>>({});
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  async function save(publish=false) {
    setBusy(true);setMessage("");
    try {
      await request(`/api/admin/incoming-deals/${selected.id}`,"PUT",draft);
      if(publish) await request(`/api/admin/incoming-deals/${selected.id}/publish`,"POST");
      setMessage(publish?"Published to Marketplace.":"Draft saved privately.");
      await client.invalidateQueries({queryKey:["incoming-deals"]});
      await client.invalidateQueries({queryKey:["properties"]});
      if(publish)setSelected(null);
    }catch(e){setMessage((e as Error).message);}finally{setBusy(false);}
  }
  async function pull() {
    setBusy(true);setMessage("");
    try {
      // Keep anything typed so far; the pull only fills blank fields.
      await request(`/api/admin/incoming-deals/${selected.id}`,"PUT",draft);
      const result=await request(`/api/admin/incoming-deals/${selected.id}/pull`,"POST");
      setDraft(result.draft);
      const parts=[result.photosAdded?`${result.photosAdded} photo${result.photosAdded===1?"":"s"} added`:"no new photos",
        result.filled.filter((f:string)=>f!=="photos").length?`filled ${result.filled.filter((f:string)=>f!=="photos").map((f:string)=>f.replace(/([A-Z])/g," $1").toLowerCase()).join(", ")}`:""];
      if(result.photosSkipped)parts.push(`${result.photosSkipped} skipped (not JPEG, PNG or WebP, or over 10 MB)`);
      setMessage(`Pulled from SSP HQ: ${parts.filter(Boolean).join("; ")}.`);
      await client.invalidateQueries({queryKey:["incoming-deals"]});
    }catch(e){setMessage((e as Error).message);}finally{setBusy(false);}
  }
  async function upload(files: FileList | null) {
    if(!files?.length)return;setBusy(true);
    try {
      const urls:string[]=[];
      for(const file of Array.from(files)){
        const form=new FormData();form.append("file",file);
        const response=await fetch("/api/admin/upload/photo",{method:"POST",body:form});
        const data=await response.json();if(!response.ok)throw new Error(data.error||"Photo upload failed");urls.push(data.url);
      }
      setDraft(d=>({...d,mainPhotoUrl:d.mainPhotoUrl||urls[0],galleryPhotoUrls:[...(d.galleryPhotoUrls||[]),...urls.filter(u=>u!==(d.mainPhotoUrl||urls[0]))]}));
    }catch(e){setMessage((e as Error).message);}finally{setBusy(false);}
  }
  const editor=selected&&<form onSubmit={e=>{e.preventDefault();void save();}} className="space-y-4 rounded border p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-bold">Review imported lead</h3>
        <button disabled={busy} type="button" className="rounded border px-4 py-2" onClick={()=>void pull()}>Pull from SSP HQ</button>
      </div>
      <p className="text-sm opacity-75">Pull copies the photos, address, closing date, purchase price and target sale price (as the comparable sale estimate) from SSP HQ. It only fills blank fields and never publishes.</p>
      <div className="grid gap-3 md:grid-cols-2">{fields.map(field=><label key={field} className="grid gap-1 text-sm">
        {field.replace(/([A-Z])/g," $1")}
        <input className="rounded border bg-transparent p-2" disabled={busy} type={numeric.has(field)?"number":field==="closingDate"?"date":"text"} min={numeric.has(field)?0:undefined} step={field==="baths"?"0.5":"1"} value={draft[field]??""} onChange={e=>setDraft(d=>({...d,[field]:numeric.has(field)?(e.target.value===""?undefined:Number(e.target.value)):e.target.value}))}/>
      </label>)}</div>
      <label className="block">Add photos<input className="block" disabled={busy} type="file" accept="image/*" multiple onChange={e=>void upload(e.target.files)}/></label>
      <div className="flex flex-wrap gap-3">{[draft.mainPhotoUrl,...(draft.galleryPhotoUrls||[])].filter(Boolean).map((url:string)=><img key={url} src={url} alt="Draft property" className="h-24 w-32 rounded object-cover"/>)}</div>
      <div className="flex flex-wrap gap-3">
        <button disabled={busy} type="submit" className="rounded border px-4 py-2">Save Draft</button>
        <button disabled={busy} type="button" className="rounded bg-red-600 px-4 py-2 text-white" onClick={()=>void save(true)}>Publish to Marketplace</button>
        <button disabled={busy} type="button" onClick={()=>setSelected(null)}>Close</button>
      </div>
    </form>;
  return <section className="space-y-5 p-4">
    <h2 className="text-xl font-bold">Incoming Deals</h2>
    <p>Imports stay private until you publish. No deal-alert emails are sent automatically.</p>
    {isLoading?<p>Loading queue…</p>:error?<p role="alert">Unable to load incoming deals.</p>:!rows.length?<p>No incoming leads yet. Connect SSP Dashboard using the integration instructions.</p>:rows.map((row:any)=><div key={row.id} className="space-y-3"><button disabled={!!row.property_id||busy} onClick={()=>{setSelected(row);setDraft(row.draft);setMessage("");}} className="block w-full rounded border p-4 text-left">
      {row.payload.address} — {row.property_id?"Published":selected?.id===row.id?"Open below":"Pending review · click to review"}
    </button>
      {selected?.id===row.id&&<>{message&&<p role="status">{message}</p>}{editor}</>}
    </div>)}
    {!selected&&message&&<p role="status">{message}</p>}
  </section>;
}
