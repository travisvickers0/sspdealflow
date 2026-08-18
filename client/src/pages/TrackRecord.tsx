import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Layout } from "@/components/Layout";
import { AccentWord } from "@/components/marketing";
import { PAST_PERFORMANCE, ROI_DEFINITION } from "@/content";
import { formatCompactMoney, formatDate, formatDays, formatFullMoney, formatRoiPct, median } from "@/lib/format";
import { Loader2, MapPin } from "lucide-react";
import type { ClosedDeal } from "@shared/schema";

type OutcomeFilter = "All" | "Profitable" | "Losses";
type SourceFilter = "All" | "HUD" | "REO" | "Auction";
type StructureFilter = "All" | "JV" | "Financed" | "Cash";
type SortOption = "newest" | "oldest" | "roiHigh" | "roiLow" | "profitHigh" | "holdLow";
type DealStructure = "JV" | "Cash" | "Financed";

function dealStructure(deal: ClosedDeal): DealStructure {
  if ((deal.investorCapital ?? 0) > 0) return "JV";
  if (deal.investorRoi == null || deal.investorRoi === 0) return "Cash";
  return "Financed";
}

function dealSource(deal: ClosedDeal): string {
  const raw = (deal.source ?? "").trim();
  if (!raw) return "—";
  const upper = raw.toUpperCase();
  if (upper.includes("HUD")) return "HUD";
  if (upper.includes("REO") || upper.includes("BANK")) return "REO";
  if (upper.includes("AUCTION")) return "Auction";
  return raw;
}

function dealRoi(deal: ClosedDeal): number | null {
  return deal.investorRoi != null && deal.investorRoi !== 0 ? deal.investorRoi : null;
}

function closeTime(deal: ClosedDeal): number {
  return deal.closeDate ? new Date(deal.closeDate).getTime() || 0 : 0;
}

function csvEscape(value: string | number | null | undefined): string {
  const s = value == null ? "" : String(value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const pillSelectClass =
  "text-[12px] font-semibold text-[#0d0c0b] bg-[rgba(13,12,11,0.06)] border-0 rounded-full px-3.5 py-[9px] cursor-pointer outline-none min-w-0";

const structureBadge: Record<DealStructure, { bg: string; color: string }> = {
  JV: { bg: "rgba(59,130,246,0.10)", color: "#2563eb" },
  Cash: { bg: "rgba(245,158,11,0.12)", color: "#b45309" },
  Financed: { bg: "rgba(13,12,11,0.06)", color: "rgba(13,12,11,0.5)" },
};

function DealCard({
  deal,
  index,
}: {
  deal: ClosedDeal;
  index: number;
}) {
  const [, setLocation] = useLocation();
  const photo = deal.mainPhotoUrl;

  const acqDate = deal.acquisitionDate
    ? new Date(deal.acquisitionDate).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "—";
  const closeDate = deal.closeDate
    ? new Date(deal.closeDate).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "—";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setLocation(`/track-record/${deal.slug}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setLocation(`/track-record/${deal.slug}`);
        }
      }}
      className="group animate-[fade-up_0.5s_ease_forwards] bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] overflow-hidden cursor-pointer transition-all hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,0,0,0.1)] hover:border-[rgba(13,12,11,0.12)] shadow-[0_2px_8px_rgba(0,0,0,0.04)] opacity-0"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#c8d8b0]">
        {photo ? (
          <img
            src={photo}
            alt={deal.address}
            className="w-full h-full object-cover object-[50%_40%] transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#c8d8b0] to-[#a8bc90]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.3)] to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[rgba(10,9,8,0.7)] backdrop-blur-sm border border-[rgba(255,255,255,0.12)] rounded-full px-2.5 py-1">
            <span className="w-1.5 h-1.5 bg-[#4ade80] rounded-full flex-shrink-0" />
            <span className="text-[9px] font-bold tracking-[0.07em] uppercase text-[rgba(255,255,255,0.8)]">
              Completed
            </span>
          </div>
          {(deal.investorRoi == null || deal.investorRoi === 0) && (
            <div className="flex items-center gap-1.5 bg-[rgba(10,9,8,0.7)] backdrop-blur-sm border border-[rgba(255,255,255,0.12)] rounded-full px-2.5 py-1">
              <span className="text-[9px] font-bold tracking-[0.07em] uppercase text-amber-400">
                Cash Deal
              </span>
            </div>
          )}
        </div>

        {deal.annualizedRoi != null ? (
          <div className="absolute bottom-3 right-3 bg-white rounded-[8px] px-2.5 py-1.5 text-right">
            <div className="font-mono text-[14px] font-medium text-[#16a34a] leading-none">
              {deal.annualizedRoi.toFixed(1)}%
            </div>
            <div className="text-[8px] font-semibold tracking-[0.08em] uppercase text-[rgba(13,12,11,0.4)] mt-0.5">
              Ann. ROI
            </div>
          </div>
        ) : null}
      </div>

      <div className="p-4">
        <div className="text-[15px] font-bold text-[#0d0c0b] mb-0.5 tracking-[-0.01em] truncate">
          {deal.address}
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[rgba(13,12,11,0.4)] mb-3">
          <MapPin className="h-3 w-3 flex-shrink-0" />
          {deal.city}, {deal.state}
          {deal.zip ? ` ${deal.zip}` : ""}
        </div>

        <div className="grid grid-cols-3 gap-px bg-[rgba(13,12,11,0.07)] rounded-[10px] overflow-hidden mb-3">
          <div className="bg-[#f7f4ef] px-3 py-2.5">
            <div className="font-mono text-[14px] font-medium text-[#16a34a] leading-none mb-1">
              {formatCompactMoney(deal.dealProfit)}
            </div>
            <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
              Profit
            </div>
          </div>
          <div className="bg-[#f7f4ef] px-3 py-2.5">
            {deal.investorRoi != null && deal.investorRoi > 0 ? (
              <>
                <div className="font-mono text-[14px] font-medium text-[#2563eb] leading-none mb-1">
                  {deal.investorRoi.toFixed(2)}%
                </div>
                <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
                  Inv. ROI
                </div>
              </>
            ) : (
              <>
                <div className="font-mono text-[11px] font-semibold text-amber-600 leading-none mb-1">
                  Cash Deal
                </div>
                <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
                  No JV
                </div>
              </>
            )}
          </div>
          <div className="bg-[#f7f4ef] px-3 py-2.5">
            <div className="font-mono text-[14px] font-medium text-[#0d0c0b] leading-none mb-1">
              {deal.daysHeld != null ? `${deal.daysHeld}d` : "—"}
            </div>
            <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
              Days Held
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[rgba(13,12,11,0.06)] pt-3">
          <div className="text-[10px] text-[rgba(13,12,11,0.4)]">
            <div className="font-semibold text-[11px] text-[#0d0c0b] mb-0.5">{acqDate}</div>
            Acquired
          </div>
          <div className="flex-1 h-px bg-[rgba(13,12,11,0.1)] mx-2 relative top-[-4px]" />
          <div className="font-mono text-[10px] font-medium text-[#e8432d] bg-[rgba(232,67,45,0.08)] border border-[rgba(232,67,45,0.15)] px-2 py-1 rounded-[4px] flex-shrink-0">
            {deal.daysHeld ? `${deal.daysHeld}d` : "—"}
          </div>
          <div className="flex-1 h-px bg-[rgba(13,12,11,0.1)] mx-2 relative top-[-4px]" />
          <div className="text-[10px] text-[rgba(13,12,11,0.4)] text-right">
            <div className="font-semibold text-[11px] text-[#0d0c0b] mb-0.5">{closeDate}</div>
            Closed
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrackRecord() {
  const { data: deals = [], isLoading } = useQuery<ClosedDeal[]>({
    queryKey: ["/api/closed-deals"],
  });
  const [, setLocation] = useLocation();

  const [trState, setTrState] = useState("All");
  const [outcome, setOutcome] = useState<OutcomeFilter>("All");
  const [source, setSource] = useState<SourceFilter>("All");
  const [structure, setStructure] = useState<StructureFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const stats = useMemo(() => {
    if (!deals.length) {
      return {
        total: 0,
        capital: 0,
        profit: 0,
        avgHold: 0,
        medianRoi: "—" as string,
        profitPct: 0,
        updatedAt: null as string | null,
      };
    }

    const jvRois = deals.map((d) => d.investorRoi).filter((roi): roi is number => roi != null && roi > 0);
    const holds = deals.map((d) => d.daysHeld).filter((n): n is number => n != null);
    const closeDates = deals
      .map((d) => (d.closeDate ? new Date(d.closeDate) : null))
      .filter((d): d is Date => d != null && !Number.isNaN(d.getTime()));
    const latest = closeDates.length ? new Date(Math.max(...closeDates.map((d) => d.getTime()))) : null;

    return {
      total: deals.length,
      capital: deals.reduce(
        (sum, deal) => sum + (deal.investorCapital || deal.cashToClose || deal.totalUses || 0),
        0,
      ),
      profit: deals.reduce((sum, deal) => sum + (deal.dealProfit ?? 0), 0),
      avgHold: holds.length ? Math.round(holds.reduce((sum, n) => sum + n, 0) / holds.length) : 0,
      medianRoi: jvRois.length === 0 ? "—" : formatRoiPct(median(jvRois)),
      profitPct: Math.round((deals.filter((deal) => (deal.dealProfit ?? 0) > 0).length / deals.length) * 100),
      updatedAt: latest
        ? latest.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        : null,
    };
  }, [deals]);

  const stateOpts = useMemo(() => {
    const unique = Array.from(new Set(deals.map((deal) => deal.state).filter(Boolean))).sort();
    return unique;
  }, [deals]);

  const filtered = useMemo(() => {
    let next = deals.filter((deal) => {
      if (trState !== "All" && deal.state !== trState) return false;
      const src = dealSource(deal);
      if (source !== "All" && src !== source) return false;
      const struct = dealStructure(deal);
      if (structure !== "All" && struct !== structure) return false;
      const isLoss = (deal.dealProfit ?? 0) < 0;
      if (outcome === "Profitable" && isLoss) return false;
      if (outcome === "Losses" && !isLoss) return false;
      return true;
    });

    const sorts: Record<SortOption, (a: ClosedDeal, b: ClosedDeal) => number> = {
      newest: (a, b) => closeTime(b) - closeTime(a),
      oldest: (a, b) => closeTime(a) - closeTime(b),
      roiHigh: (a, b) => (dealRoi(b) ?? -Infinity) - (dealRoi(a) ?? -Infinity),
      roiLow: (a, b) => (dealRoi(a) ?? Infinity) - (dealRoi(b) ?? Infinity),
      profitHigh: (a, b) => (b.dealProfit ?? 0) - (a.dealProfit ?? 0),
      holdLow: (a, b) => (a.daysHeld ?? 0) - (b.daysHeld ?? 0),
    };
    return [...next].sort(sorts[sortBy]);
  }, [deals, trState, outcome, source, structure, sortBy]);

  const downloadCsv = () => {
    const head = "address,city,state,source,structure,purchase,all_in,sale,net_profit,roi,days_held,sold_date";
    const body = deals
      .map((d) =>
        [
          csvEscape(d.address),
          csvEscape(d.city),
          csvEscape(d.state),
          csvEscape(dealSource(d)),
          csvEscape(dealStructure(d)),
          d.purchasePrice == null ? "" : Math.round(d.purchasePrice),
          d.totalUses == null ? "" : Math.round(d.totalUses),
          d.salePrice == null ? "" : Math.round(d.salePrice),
          d.dealProfit == null ? "" : Math.round(d.dealProfit),
          dealRoi(d) == null ? "" : dealRoi(d)!.toFixed(1),
          d.daysHeld ?? "",
          d.closeDate ? formatDate(d.closeDate) : "",
        ].join(","),
      )
      .join("\n");
    const blob = new Blob([`${head}\n${body}`], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ssp-track-record-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const bandStats = [
    { val: isLoading ? "—" : String(stats.total), label: "Deals Closed", green: false },
    { val: isLoading ? "—" : formatCompactMoney(stats.capital), label: "Capital Deployed", green: false },
    { val: isLoading ? "—" : formatCompactMoney(stats.profit), label: "Profit Realized", green: true },
    { val: isLoading ? "—" : stats.medianRoi, label: "Median Deal ROI", green: false },
    { val: isLoading ? "—" : formatDays(stats.avgHold), label: "Avg. Hold", green: false },
    { val: isLoading ? "—" : `${stats.profitPct}%`, label: "Profitable Closings", green: false },
  ];

  return (
    <Layout transparentNavDark>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 sm:px-10 lg:px-6 pt-[72px] pb-10">
          <div className="max-w-[1360px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-[18px]">
              Verified Closed Deals
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-end mb-10">
              <h1
                className="font-bold tracking-[-0.03em] leading-[0.94] m-0"
                style={{ fontSize: "clamp(44px,5vw,66px)" }}
              >
                Every deal we&apos;ve
                <br />
                closed. <AccentWord>Including</AccentWord>
                <br />
                the losses.
              </h1>
              <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                Seventy-nine closed acquisitions across seventeen states, with purchase price, all-in cost, sale price,
                net profit, ROI, and days held on each one. Seven lost money. They are in the default view. Sort by
                lowest ROI and read them first.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-[rgba(13,12,11,0.10)] border border-[rgba(13,12,11,0.10)] rounded-[20px] overflow-hidden">
              {bandStats.map((stat) => (
                <div key={stat.label} className="bg-[#f7f4ef] px-5 py-6">
                  <div
                    className={`font-mono font-medium leading-none tracking-[-0.02em] mb-2 ${
                      stat.green ? "text-[#16a34a]" : "text-[#0d0c0b]"
                    }`}
                    style={{ fontSize: "clamp(26px,2.4vw,34px)" }}
                  >
                    {stat.val}
                  </div>
                  <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.3)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-6 flex-wrap mt-3.5 items-start">
              <p className="text-[12px] leading-[1.7] text-[rgba(13,12,11,0.42)] m-0 max-w-[760px] text-pretty">
                ROI is {ROI_DEFINITION.charAt(0).toLowerCase() + ROI_DEFINITION.slice(1)} Average hold {stats.avgHold}{" "}
                days. Median is used rather than mean because a single outlier deal inflates the average. {PAST_PERFORMANCE}
              </p>
              {stats.updatedAt ? (
                <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] m-0 whitespace-nowrap">
                  Updated {stats.updatedAt}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <div className="sticky top-[68px] z-40 bg-[rgba(247,244,239,0.94)] backdrop-blur-[14px] border-y border-[rgba(13,12,11,0.10)]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-6 py-3.5 flex items-center justify-between gap-5 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={trState}
                onChange={(e) => setTrState(e.target.value)}
                data-testid="select-state"
                className={pillSelectClass}
              >
                <option value="All">All states</option>
                {stateOpts.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <select
                value={outcome}
                onChange={(e) => setOutcome(e.target.value as OutcomeFilter)}
                data-testid="select-outcome"
                className={pillSelectClass}
              >
                <option value="All">All outcomes</option>
                <option value="Profitable">Profitable only</option>
                <option value="Losses">Losses only</option>
              </select>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as SourceFilter)}
                data-testid="select-source"
                className={pillSelectClass}
              >
                <option value="All">All sources</option>
                <option value="HUD">HUD</option>
                <option value="REO">Bank REO</option>
                <option value="Auction">Auction</option>
              </select>
              <select
                value={structure}
                onChange={(e) => setStructure(e.target.value as StructureFilter)}
                data-testid="select-structure"
                className={pillSelectClass}
              >
                <option value="All">All structures</option>
                <option value="JV">JV</option>
                <option value="Financed">Financed</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <div className="flex items-center gap-3.5 flex-wrap">
              <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[rgba(13,12,11,0.42)]">
                Showing {filtered.length} {filtered.length === 1 ? "deal" : "deals"}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                data-testid="select-sort"
                className="text-[12px] font-semibold text-[#0d0c0b] bg-white border border-[rgba(13,12,11,0.10)] rounded-full px-3.5 py-[9px] cursor-pointer outline-none"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="roiHigh">Highest ROI</option>
                <option value="roiLow">Lowest ROI</option>
                <option value="profitHigh">Largest profit</option>
                <option value="holdLow">Shortest hold</option>
              </select>
              <button
                type="button"
                onClick={downloadCsv}
                data-testid="button-download-csv"
                className="text-[12px] font-semibold text-[#0d0c0b] bg-transparent border border-[rgba(13,12,11,0.12)] rounded-full px-3.5 py-[9px] cursor-pointer"
              >
                Download CSV
              </button>
            </div>
          </div>
        </div>

        <section className="px-6 sm:px-10 lg:px-6 pt-8 pb-[88px]">
          <div className="max-w-[1360px] mx-auto">
            {isLoading ? (
              <div className="flex justify-center py-24">
                <Loader2 className="h-8 w-8 animate-spin text-[#e8432d]" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-24 text-[rgba(13,12,11,0.4)]">No deals match these filters.</div>
            ) : (
              <>
                <div className="md:hidden grid grid-cols-1 gap-4">
                  {filtered.map((deal, index) => (
                    <DealCard key={deal.id} deal={deal} index={index} />
                  ))}
                </div>

                <div className="hidden md:block border border-[rgba(13,12,11,0.10)] rounded-[20px] overflow-x-auto bg-white">
                  <div
                    className="grid min-w-[1180px] gap-0 px-5 py-3.5 bg-[#ede9e1] border-b border-[rgba(13,12,11,0.10)]"
                    style={{ gridTemplateColumns: "2.1fr 0.7fr 0.8fr 1fr 1fr 1fr 1fr 0.7fr 0.6fr 1fr" }}
                  >
                    {["Property", "Source", "Structure", "Purchase", "All-in", "Sale", "Net Profit", "ROI", "Held", "Sold"].map(
                      (h, i) => (
                        <div
                          key={h}
                          className={`text-[9px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] ${
                            i >= 3 ? "text-right" : ""
                          }`}
                        >
                          {h}
                        </div>
                      ),
                    )}
                  </div>
                  {filtered.map((deal) => {
                    const isLoss = (deal.dealProfit ?? 0) < 0;
                    const moneyColor = isLoss ? "text-[#e8432d]" : "text-[#16a34a]";
                    const struct = dealStructure(deal);
                    const badge = structureBadge[struct];
                    return (
                      <div
                        key={deal.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setLocation(`/track-record/${deal.slug}`)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setLocation(`/track-record/${deal.slug}`);
                          }
                        }}
                        className="grid min-w-[1180px] gap-0 px-5 py-3.5 border-b border-[rgba(13,12,11,0.06)] items-center cursor-pointer hover:bg-[#f7f4ef]"
                        style={{ gridTemplateColumns: "2.1fr 0.7fr 0.8fr 1fr 1fr 1fr 1fr 0.7fr 0.6fr 1fr" }}
                      >
                        <div>
                          <div className="text-[13px] font-semibold leading-[1.3]">{deal.address}</div>
                          <div className="text-[11px] text-[rgba(13,12,11,0.42)]">
                            {deal.city}, {deal.state}
                          </div>
                        </div>
                        <div className="font-mono text-[10px] tracking-[0.06em] uppercase text-[rgba(13,12,11,0.5)]">
                          {dealSource(deal)}
                        </div>
                        <div>
                          <span
                            className="text-[9px] font-bold tracking-[0.07em] uppercase px-2 py-1 rounded-[5px]"
                            style={{ background: badge.bg, color: badge.color }}
                          >
                            {struct}
                          </span>
                        </div>
                        <div className="font-mono text-[13px] text-right text-[rgba(13,12,11,0.62)]">
                          {formatFullMoney(deal.purchasePrice)}
                        </div>
                        <div className="font-mono text-[13px] text-right text-[rgba(13,12,11,0.62)]">
                          {formatFullMoney(deal.totalUses)}
                        </div>
                        <div className="font-mono text-[13px] text-right">{formatFullMoney(deal.salePrice)}</div>
                        <div className={`font-mono text-[13px] font-medium text-right ${moneyColor}`}>
                          {formatFullMoney(deal.dealProfit)}
                        </div>
                        <div className={`font-mono text-[13px] text-right ${isLoss ? "text-[#e8432d]" : ""}`}>
                          {formatRoiPct(dealRoi(deal))}
                        </div>
                        <div className="font-mono text-[13px] text-right text-[rgba(13,12,11,0.62)]">
                          {formatDays(deal.daysHeld)}
                        </div>
                        <div className="font-mono text-[12px] text-right text-[rgba(13,12,11,0.42)]">
                          {formatDate(deal.closeDate)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            <p className="text-[12px] text-[rgba(13,12,11,0.42)] mt-4 mb-0 text-pretty">
              Figures are net of closing, carry, and selling costs. Deal-level records are available to lenders and
              capital partners on request.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
