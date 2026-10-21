import type { Property } from "@shared/schema";
import { formatFullMoney } from "@/lib/format";

export function MemberDealDetails({ property }: { property: Property }) {
  const documents = ((Array.isArray(property.documents) ? property.documents : []) as Array<{ id?: string; name?: string; url?: string; filename?: string; filepath?: string }>).map(doc => ({ ...doc, filename: doc.name || doc.filename, filepath: doc.url || doc.filepath }));
  const comps = (Array.isArray(property.comps) ? property.comps : []) as Array<{ id?: string; address?: string; price?: number; beds?: number; baths?: number; sqft?: number; soldDate?: string }>;
  const money = (value: number | null) => value == null ? "Not provided" : formatFullMoney(value);
  return (
    <section className="mt-10 space-y-6 text-sm text-muted-dark" aria-label="Member deal details">
      <h2 className="text-xl font-bold text-cream">Member Deal Details</h2>
      <dl className="grid grid-cols-2 gap-4">
        {[
          ["Investor profit", money(property.investorProfit)],
          ["Sponsor profit", money(property.sponsorProfit)],
          ["Total project profit", money(property.totalProjectProfit)],
          ["Final sale price", money(property.finalSalePrice)],
          ["Realized ROI", property.realizedROI == null ? "Not provided" : `${property.realizedROI}%`],
          ["Closing date", property.closingDate || "Not provided"],
          ["Exit date", property.exitDate || "Not provided"],
        ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd className="mt-1 font-mono text-cream">{value}</dd></div>)}
      </dl>
      <h3 className="font-bold text-cream">Comparable Sales</h3>
      {comps.length ? comps.map((comp, i) => (
        <div key={comp.id || i} className="rounded-lg border border-hairline-dark p-4">
          <p className="font-semibold text-cream">{comp.address || "Comparable property"}</p>
          <p>{comp.price == null ? "Price not provided" : formatFullMoney(comp.price)} · {comp.beds ?? "—"} beds · {comp.baths ?? "—"} baths · {comp.sqft ?? "—"} sq ft</p>
          {comp.soldDate && <p>Sold: {comp.soldDate}</p>}
        </div>
      )) : <p>No comparable sales have been uploaded for this deal.</p>}
      <h3 className="font-bold text-cream">Deal Documents</h3>
      {documents.length ? documents.map((doc, i) => (
        doc.filepath && /^(\/(?!\/)|https:\/\/)/i.test(doc.filepath)
          ? <a key={doc.id || i} href={doc.filepath} target="_blank" rel="noopener noreferrer" className="block underline text-cream">{doc.filename || "View document"}</a>
          : <p key={doc.id || i}>{doc.filename || "Document"} — link unavailable</p>
      )) : <p>No documents have been uploaded for this deal.</p>}
    </section>
  );
}
