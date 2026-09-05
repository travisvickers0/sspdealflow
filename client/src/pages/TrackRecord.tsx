import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { ClosedDeal } from "@shared/schema";
import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow, LoadingState, StatGrid } from "@/components/ssp";
import { DISCLAIMERS, OFFERING, PAGE_COPY, STATES, STATS } from "@/content";
import { formatDate, formatDays, formatFullMoney, formatRoiPct } from "@/lib/format";

type Structure = "JV" | "Financed" | "Cash";
type Sort = "newest" | "roiHigh" | "roiLow" | "profitHigh" | "holdHigh" | "holdLow";

// TODO: replace this derivation when the closed-deals API exposes structure.
function structureFor(deal: ClosedDeal): Structure {
  if ((deal.investorCapital ?? 0) > 0) return "JV";
  if (deal.investorRoi == null || deal.investorRoi === 0) return "Cash";
  return "Financed";
}

function sourceFor(deal: ClosedDeal) {
  const source = (deal.source ?? "").toUpperCase();
  if (source.includes("REO") || source.includes("BANK")) return "Bank-owned";
  if (source.includes("AUCTION")) return "Auction";
  if (source.includes("OFF") && source.includes("MARKET")) return "Off-market";
  return source ? "Bank-owned" : "—";
}

function allInFor(deal: ClosedDeal) {
  return deal.totalUses ?? ((deal.purchasePrice ?? 0) + (deal.rehabCosts ?? 0) + (deal.acquisitionCosts ?? 0) + (deal.holdingCosts ?? 0) + (deal.salesCosts ?? 0));
}

function SelectControl({ label, value, onChange, options, testId }: { label: string; value: string; onChange: (value: string) => void; options: readonly string[]; testId: string }) {
  return (
    <label className="flex min-w-0 flex-col gap-1">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} data-testid={testId} className="min-h-11 rounded-[var(--radius-pill)] border-0 bg-ink/6 px-3.5 text-xs font-semibold text-ink outline-none">
        {options.map((option) => <option key={option} value={option}>{option === "All" ? `All ${label.toLowerCase()}s` : option}</option>)}
      </select>
    </label>
  );
}

export default function TrackRecord() {
  const { data: deals = [], isLoading } = useQuery<ClosedDeal[]>({ queryKey: ["/api/closed-deals"] });
  const params = new URLSearchParams(window.location.search);
  const [state, setState] = useState(params.get("state") ?? "All");
  const [outcome, setOutcome] = useState(params.get("outcome") ?? "All");
  const [source, setSource] = useState(params.get("source") ?? "All");
  const [structure, setStructure] = useState(params.get("structure") ?? "All");
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) ?? "newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams();
    if (state !== "All") query.set("state", state);
    if (outcome !== "All") query.set("outcome", outcome);
    if (source !== "All") query.set("source", source);
    if (structure !== "All") query.set("structure", structure);
    if (sort !== "newest") query.set("sort", sort);
    window.history.replaceState(null, "", `${window.location.pathname}${query.size ? `?${query}` : ""}`);
  }, [state, outcome, source, structure, sort]);

  useEffect(() => {
    if (!filtersOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, [filtersOpen]);

  const filtered = useMemo(() => {
    const rows = deals.filter((deal) => {
      if (state !== "All" && deal.state !== state) return false;
      if (outcome === "Profitable" && (deal.dealProfit ?? 0) <= 0) return false;
      if (outcome === "Losses" && (deal.dealProfit ?? 0) >= 0) return false;
      if (source !== "All" && sourceFor(deal) !== source) return false;
      if (structure !== "All" && structureFor(deal) !== structure) return false;
      return true;
    });
    return rows.sort((a, b) => {
      if (sort === "roiHigh") return (b.investorRoi ?? 0) - (a.investorRoi ?? 0);
      if (sort === "roiLow") return (a.investorRoi ?? 0) - (b.investorRoi ?? 0);
      if (sort === "profitHigh") return (b.dealProfit ?? 0) - (a.dealProfit ?? 0);
      if (sort === "holdHigh") return (b.daysHeld ?? 0) - (a.daysHeld ?? 0);
      if (sort === "holdLow") return (a.daysHeld ?? 0) - (b.daysHeld ?? 0);
      return new Date(b.closeDate ?? 0).getTime() - new Date(a.closeDate ?? 0).getTime();
    });
  }, [deals, state, outcome, source, structure, sort]);

  const activeFilterCount = [state, outcome, source, structure].filter((value) => value !== "All").length;
  const summary = [
    { label: "Realized Exits", value: STATS.realizedExitsDisplay },
    { label: "Capital Deployed", value: STATS.capitalDeployedDisplay },
    { label: "Profit Realized", value: STATS.profitRealizedDisplay, tone: "gain" as const },
    { label: "Median Profit / Deal", value: STATS.medianProfitDisplay },
    { label: "Median Hold", value: STATS.medianHoldDisplay },
    { label: "Profitable Closings", value: STATS.profitableClosingsDisplay },
  ];

  const downloadCsv = () => {
    const header = ["address", "city", "state", "source", "structure", "purchase", "all_in", "sale", "net_profit", "roi", "days_held", "sold_date"];
    const escape = (value: unknown) => {
      const text = value == null ? "" : String(value);
      return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
    };
    const rows = filtered.map((deal) => [
      deal.address, deal.city, deal.state, sourceFor(deal), structureFor(deal), deal.purchasePrice,
      allInFor(deal), deal.salePrice, deal.dealProfit, deal.investorRoi, deal.daysHeld, deal.closeDate,
    ]);
    const blob = new Blob([[header, ...rows].map((row) => row.map(escape).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = `ssp-track-record-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(anchor.href);
  };

  const filterControls = (
    <>
      <SelectControl label="State" value={state} onChange={setState} options={["All", ...STATES.map((item) => item.code)]} testId="select-state" />
      <SelectControl label="Outcome" value={outcome} onChange={setOutcome} options={["All", "Profitable", "Losses"]} testId="select-outcome" />
      <SelectControl label="Source" value={source} onChange={setSource} options={["All", "Bank-owned", "Auction", "Off-market"]} testId="select-source" />
      <SelectControl label="Structure" value={structure} onChange={setStructure} options={["All", "JV", "Financed", "Cash"]} testId="select-structure" />
    </>
  );

  return (
    <Layout>
      <section className="px-5 pb-10 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="ssp-container">
          <Eyebrow>Verified Closed Deals</Eyebrow>
          <div className="mb-10 grid items-end gap-10 lg:grid-cols-2 lg:gap-14">
            <h1 className="ssp-h1">Every deal we've<br />closed. <Accent>Including</Accent><br />the losses.</h1>
            <p className="text-base leading-[1.75] text-ink-body">{PAGE_COPY.track.lede}</p>
          </div>
          <StatGrid items={summary} columns="grid-cols-2 md:grid-cols-3 lg:grid-cols-6" />
          <div className="mt-3.5 flex flex-wrap justify-between gap-6">
            <Disclaimer className="max-w-[760px]">{DISCLAIMERS.record}</Disclaimer>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">Unaudited · As of {OFFERING.asOf}</p>
          </div>
        </div>
      </section>

      <div className="sticky top-[60px] z-30 border-y border-ink-hairline bg-paper/94 backdrop-blur-[14px] lg:top-[68px]">
        <div className="ssp-container flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 lg:px-6">
          <div className="hidden flex-wrap items-center gap-2 md:flex">{filterControls}</div>
          <button type="button" data-testid="button-open-filters" onClick={() => setFiltersOpen(true)} className="min-h-11 rounded-[var(--radius-pill)] bg-ink/6 px-4 text-xs font-semibold md:hidden">Filters · {activeFilterCount}</button>
          <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-ink-caption sm:inline">Showing {filtered.length}</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as Sort)} data-testid="select-sort" className="min-h-11 rounded-[var(--radius-pill)] border border-ink-hairline bg-white px-3.5 text-xs font-semibold">
              <option value="newest">Newest first</option><option value="roiHigh">Highest ROI</option><option value="roiLow">Lowest ROI</option><option value="profitHigh">Largest profit</option><option value="holdHigh">Longest hold</option><option value="holdLow">Shortest hold</option>
            </select>
            <button type="button" onClick={downloadCsv} data-testid="button-download-csv" className="hidden min-h-11 rounded-[var(--radius-pill)] border border-ink-hairline px-3.5 text-xs font-semibold sm:block">Download CSV</button>
          </div>
        </div>
      </div>

      <section className="px-5 pb-[88px] pt-8 lg:px-6">
        <div className="ssp-container">
          {isLoading ? <LoadingState /> : (
            <>
              <div className="hidden overflow-x-auto rounded-[var(--radius-card)] border border-ink-hairline bg-white md:block">
                <div className="grid min-w-[1180px] grid-cols-[2.1fr_.7fr_.8fr_1fr_1fr_1fr_1fr_.7fr_.6fr_1fr] bg-band px-5 py-3.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-caption">
                  {["Property", "Source", "Structure", "Purchase", "All-in", "Sale", "Net Profit", "ROI", "Held", "Sold"].map((column, index) => <div key={column} className={index > 2 ? "text-right" : ""}>{column}</div>)}
                </div>
                {filtered.map((deal) => {
                  const loss = (deal.dealProfit ?? 0) < 0;
                  return (
                    <Link key={deal.id} href={`/track-record/${deal.slug}`} data-testid={`row-deal-${deal.id}`} className="grid min-w-[1180px] grid-cols-[2.1fr_.7fr_.8fr_1fr_1fr_1fr_1fr_.7fr_.6fr_1fr] items-center border-t border-ink-cardline px-5 py-3.5 text-[13px] hover:bg-paper">
                      <div><div className="font-semibold">{deal.address}</div><div className="text-[11px] text-ink-caption">{deal.city}, {deal.state}</div></div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-body">{sourceFor(deal)}</div>
                      <div><span className="rounded-[var(--radius-status)] bg-ink/6 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.07em]">{structureFor(deal)}</span></div>
                      {[formatFullMoney(deal.purchasePrice), formatFullMoney(allInFor(deal)), formatFullMoney(deal.salePrice), formatFullMoney(deal.dealProfit), formatRoiPct(deal.investorRoi), formatDays(deal.daysHeld), formatDate(deal.closeDate)].map((value, index) => <div key={`${deal.id}-${index}`} className={`text-right font-mono ${loss && (index === 3 || index === 4) ? "font-medium text-brand-accent" : "text-ink-body"}`}>{value}</div>)}
                    </Link>
                  );
                })}
              </div>

              <div className="grid gap-4 md:hidden">
                {filtered.map((deal) => {
                  const loss = (deal.dealProfit ?? 0) < 0;
                  return (
                    <Link key={deal.id} href={`/track-record/${deal.slug}`} data-testid={`card-deal-${deal.id}`} className="rounded-[var(--radius-card-mobile)] border border-ink-cardline bg-white p-4 shadow-[var(--shadow-card)]">
                      <div className="mb-3 flex items-start justify-between gap-3"><div><h2 className="text-[15px] font-bold">{deal.address}</h2><p className="text-[11px] text-ink-caption">{deal.city}, {deal.state} · {sourceFor(deal)}</p></div><span className={`rounded-[var(--radius-status)] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.07em] ${loss ? "bg-brand-accent/10 text-brand-accent" : "bg-gain/10 text-gain"}`}>{loss ? "Loss" : "Profit"}</span></div>
                      <div className="ssp-grid-light grid-cols-3 rounded-[var(--radius-metric)] border-0">
                        {[["Profit", formatFullMoney(deal.dealProfit)], ["ROI", formatRoiPct(deal.investorRoi)], ["Held", formatDays(deal.daysHeld)]].map(([label, value]) => <div key={label} className="bg-paper px-3 py-2.5"><div className={`mb-1 font-mono text-sm font-medium ${loss && label !== "Held" ? "text-brand-accent" : "text-ink"}`}>{value}</div><div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-ink-caption">{label}</div></div>)}
                      </div>
                      <div className="mt-3 flex justify-between gap-3 font-mono text-[10px] text-ink-caption"><span>Buy {formatFullMoney(deal.purchasePrice)}</span><span>All-in {formatFullMoney(allInFor(deal))}</span><span>Sale {formatFullMoney(deal.salePrice)}</span></div>
                    </Link>
                  );
                })}
              </div>
            </>
          )}
          <Disclaimer className="mt-4">Figures are net of closing, carry, and selling costs. Deal-level records are available to lenders and capital partners on request.</Disclaimer>
        </div>
      </section>

      {filtersOpen ? (
        <div className="fixed inset-0 z-[70] flex items-end bg-ink/40 md:hidden" onClick={() => setFiltersOpen(false)}>
          <div className="max-h-[90vh] w-full overflow-y-auto rounded-t-[var(--radius-panel)] bg-paper p-5 pb-[max(24px,env(safe-area-inset-bottom))]" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">Filter deals</h2><button type="button" onClick={() => setFiltersOpen(false)} data-testid="button-close-filters" className="size-11 text-2xl">×</button></div>
            <div className="grid gap-3">{filterControls}</div>
            <button type="button" onClick={() => setFiltersOpen(false)} data-testid="button-apply-filters" className="mt-5 min-h-[52px] w-full rounded-[var(--radius-button)] bg-ink text-sm font-semibold text-white">Show {filtered.length} deals</button>
          </div>
        </div>
      ) : null}
    </Layout>
  );
}
