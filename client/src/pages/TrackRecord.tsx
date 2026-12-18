import { useMemo, useState } from "react";
import { Layout } from "@/components/Layout";
import { Accent, Eyebrow } from "@/components/ssp";
import rawDeals from "@/data/platform-deals.json";
import {
  ERA_TABLE_BANDS,
  ERAS,
  LIFETIME_STATS,
  PLATFORM_SORT_OPTIONS,
  TRACK_RECORD_CHARTS,
  TRACK_RECORD_COPY,
  TRACK_RECORD_FOOTNOTES,
  YEARLY_RECORD,
  YEARLY_TABLE_HEADERS,
  YEARLY_TABLE_ROWS,
  YEARLY_TOTAL_ROW,
  type PlatformDeal,
  type PlatformSort,
} from "@/data/track-record";
import {
  formatTapeCompactMoney,
  formatTapeDate,
  formatTapeMoney,
  median,
} from "@/lib/format";

const deals = rawDeals as PlatformDeal[];
const TABLE_COLUMNS =
  "grid-cols-[1.2fr_0.6fr_1fr_1.1fr_0.6fr_0.8fr_1fr_1.2fr_1fr]";

function tipPosition(index: number) {
  if (index < 2) return "left-0";
  if (index > YEARLY_RECORD.length - 3) return "right-0";
  return "left-1/2 -translate-x-1/2";
}

function ChartTooltip({ index }: { index: number }) {
  const record = YEARLY_RECORD[index];
  return (
    <span
      role="tooltip"
      className={`absolute bottom-[calc(100%+8px)] z-10 whitespace-nowrap rounded-lg border border-ink-hairline bg-panel-cell px-3 py-2.5 text-left font-mono text-[11px] leading-[1.6] text-ink ${tipPosition(index)}`}
    >
      <span className="block font-medium text-brand-accent">
        {record.year === 2026 ? "2026 · year to date" : record.year}
      </span>
      <span className="block">
        {record.deals} deals{record.tn ? ` (${record.tn} TN)` : ""}
      </span>
      <span className="block">{formatTapeMoney(record.profit)} profit</span>
      <span className="block">{record.losers} lost money</span>
    </span>
  );
}

function ChartYearLabels({ axisWidth }: { axisWidth: string }) {
  return (
    <div className="mt-2 grid grid-cols-[var(--axis-width)_1fr] gap-2.5" style={{ "--axis-width": axisWidth } as React.CSSProperties}>
      <div />
      <div className="flex gap-[5px] px-0.5">
        {YEARLY_RECORD.map((record) => (
          <div
            key={record.year}
            className="min-w-0 flex-1 text-center font-mono text-[10px] leading-[1.4] text-ink-caption"
          >
            ’{String(record.year).slice(2)}
            {record.year === 2026 ? (
              <div className="whitespace-nowrap text-[8px] tracking-[0.02em] text-brand-accent">
                YTD
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function DealsChart({
  activeTip,
  setActiveTip,
}: {
  activeTip: string | null;
  setActiveTip: (key: string | null) => void;
}) {
  return (
    <div className="min-w-0 rounded-[var(--radius-card)] border border-ink-cardline bg-panel p-6 shadow-[var(--shadow-card)]">
      <div className="mb-[22px] flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-[15px] font-bold">Deals sold by year</h2>
        <div className="flex gap-3.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-caption">
          <span className="flex items-center gap-1.5">
            <span className="size-2 bg-ink" aria-hidden="true" />
            Flips
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 bg-brand-accent" aria-hidden="true" />
            TN builds / lots
          </span>
        </div>
      </div>
      <div className="grid grid-cols-[30px_1fr] gap-2.5">
        <div className="relative h-[200px] text-right font-mono text-[10px] text-ink-caption">
          <span className="absolute right-0 top-0 -translate-y-1/2">
            {TRACK_RECORD_CHARTS.dealAxis[0]}
          </span>
          <span className="absolute right-0 top-1/2 -translate-y-1/2">
            {TRACK_RECORD_CHARTS.dealAxis[1]}
          </span>
          <span className="absolute bottom-0 right-0 translate-y-1/2">
            {TRACK_RECORD_CHARTS.dealAxis[2]}
          </span>
        </div>
        <div className="relative h-[200px]">
          <span className="absolute inset-x-0 top-0 border-t border-ink-cardline" />
          <span className="absolute inset-x-0 top-1/2 border-t border-ink-cardline" />
          <span className="absolute inset-x-0 bottom-0 border-t border-ink" />
          <div className="absolute inset-0 flex items-end gap-[5px] px-0.5">
            {YEARLY_RECORD.map((record, index) => {
              const key = `deals-${record.year}`;
              return (
                <button
                  key={record.year}
                  type="button"
                  data-testid={`button-chart-deals-${record.year}`}
                  aria-label={`${record.year}: ${record.deals} deals, ${formatTapeMoney(record.profit)} profit, ${record.losers} lost money`}
                  onMouseEnter={() => setActiveTip(key)}
                  onMouseLeave={() => setActiveTip(null)}
                  onFocus={() => setActiveTip(key)}
                  onBlur={() => setActiveTip(null)}
                  onClick={() => setActiveTip(key)}
                  className="relative flex h-full min-w-0 flex-1 cursor-default flex-col justify-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                >
                  {activeTip === key ? <ChartTooltip index={index} /> : null}
                  <span
                    className="w-full bg-brand-accent"
                    style={{ height: `${(record.tn / TRACK_RECORD_CHARTS.dealMax) * 100}%` }}
                  />
                  <span
                    className="w-full bg-ink"
                    style={{
                      height: `${((record.deals - record.tn) / TRACK_RECORD_CHARTS.dealMax) * 100}%`,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <ChartYearLabels axisWidth="30px" />
    </div>
  );
}

function ProfitChart({
  activeTip,
  setActiveTip,
}: {
  activeTip: string | null;
  setActiveTip: (key: string | null) => void;
}) {
  return (
    <div className="min-w-0 rounded-[var(--radius-card)] border border-ink-cardline bg-panel p-6 shadow-[var(--shadow-card)]">
      <div className="mb-[22px] flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-[15px] font-bold">Profit to SSP by year</h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-caption">
          After JV splits
        </span>
      </div>
      <div className="grid grid-cols-[38px_1fr] gap-2.5">
        <div className="relative h-[200px] text-right font-mono text-[10px] text-ink-caption">
          <span className="absolute right-0 top-0 -translate-y-1/2">
            {TRACK_RECORD_CHARTS.profitAxis[0]}
          </span>
          <span className="absolute right-0 top-1/2 -translate-y-1/2">
            {TRACK_RECORD_CHARTS.profitAxis[1]}
          </span>
          <span className="absolute bottom-0 right-0 translate-y-1/2">
            {TRACK_RECORD_CHARTS.profitAxis[2]}
          </span>
        </div>
        <div className="relative h-[200px]">
          <span className="absolute inset-x-0 top-0 border-t border-ink-cardline" />
          <span className="absolute inset-x-0 top-1/2 border-t border-ink-cardline" />
          <span className="absolute inset-x-0 bottom-0 border-t border-ink" />
          <div className="absolute inset-0 flex items-end gap-[5px] px-0.5">
            {YEARLY_RECORD.map((record, index) => {
              const key = `profit-${record.year}`;
              return (
                <button
                  key={record.year}
                  type="button"
                  data-testid={`button-chart-profit-${record.year}`}
                  aria-label={`${record.year}: ${record.deals} deals, ${formatTapeMoney(record.profit)} profit, ${record.losers} lost money`}
                  onMouseEnter={() => setActiveTip(key)}
                  onMouseLeave={() => setActiveTip(null)}
                  onFocus={() => setActiveTip(key)}
                  onBlur={() => setActiveTip(null)}
                  onClick={() => setActiveTip(key)}
                  className="relative flex h-full min-w-0 flex-1 cursor-default flex-col justify-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                >
                  {activeTip === key ? <ChartTooltip index={index} /> : null}
                  <span
                    className="w-full bg-brand-accent"
                    style={{
                      height: `${(record.profit / TRACK_RECORD_CHARTS.profitMax) * 100}%`,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <ChartYearLabels axisWidth="38px" />
    </div>
  );
}

function YearlyTableRow({
  row,
  total = false,
}: {
  row: readonly string[];
  total?: boolean;
}) {
  return (
    <div
      className={`grid ${TABLE_COLUMNS} gap-3 border-b border-ink-cardline px-5 py-[13px] font-mono text-[13px] hover:bg-paper ${
        total ? "bg-band font-medium" : ""
      }`}
    >
      <div className="font-sans font-semibold">
        {row[0]}
        {row[1] ? (
          <sup className="ml-0.5 font-mono text-[9px] text-brand-accent">{row[1]}</sup>
        ) : null}
      </div>
      <div className="text-right">{row[2]}</div>
      <div className="text-right text-brand-accent">{row[3]}</div>
      <div className="text-right">{row[4]}</div>
      <div className="text-right text-loss">{row[5]}</div>
      <div className="text-right text-ink-body">{row[6]}</div>
      <div className="text-right">{row[7]}</div>
      <div className="text-right text-ink-body">{row[8]}</div>
      <div className="text-right text-ink-body">{row[9]}</div>
    </div>
  );
}

function EraBand({ numeral, label }: { numeral: string; label: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-ink-hairline bg-paper px-5 py-[9px]">
      <span className="font-serif text-base italic leading-none text-brand-accent">{numeral}</span>
      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-body">
        {label}
      </span>
    </div>
  );
}

function downloadCsv() {
  const header = [
    "address",
    "city",
    "state",
    "source",
    "capital",
    "purchase",
    "all_in",
    "sale",
    "net_profit",
    "margin_on_basis",
    "days_held",
    "closed",
  ];
  const escapeCsv = (value: string | number) => {
    const text = String(value);
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  const rows = deals.map((deal) => [
    deal.address,
    deal.city,
    deal.st,
    deal.source,
    deal.capital,
    deal.buy,
    deal.wholesale ? "" : deal.allIn,
    deal.sale,
    deal.net,
    deal.wholesale ? "" : ((deal.net / deal.allIn) * 100).toFixed(1),
    deal.days,
    deal.sold,
  ]);
  const contents = [header, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([contents], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `ssp-verified-tape-${deals.length}-deals.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function TrackRecord() {
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const [sort, setSort] = useState<PlatformSort>("newest");

  const sortedDeals = useMemo(() => {
    const comparators: Record<PlatformSort, (a: PlatformDeal, b: PlatformDeal) => number> = {
      newest: (a, b) => b.sold.localeCompare(a.sold),
      marginLow: (a, b) => a.net / a.allIn - b.net / b.allIn,
      marginHigh: (a, b) => b.net / b.allIn - a.net / a.allIn,
      profitHigh: (a, b) => b.net - a.net,
      holdLow: (a, b) => a.days - b.days,
    };
    return [...deals].sort(comparators[sort]);
  }, [sort]);

  const platformSummary = useMemo(() => {
    const nonWholesaleHolds = deals
      .filter((deal) => !deal.wholesale)
      .map((deal) => deal.days);
    return {
      count: deals.length,
      profit: deals.reduce((sum, deal) => sum + deal.net, 0),
      deployed: deals.reduce((sum, deal) => sum + deal.allIn, 0),
      hold: Math.round(median(nonWholesaleHolds)),
      losses: deals.filter((deal) => deal.net < 0).length,
    };
  }, []);

  return (
    <Layout>
      <section className="px-6 pb-10 pt-[clamp(44px,6vw,84px)]">
        <div className="ssp-container">
          <Eyebrow>{TRACK_RECORD_COPY.tierOneEyebrow}</Eyebrow>
          <div className="mb-11 grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] items-end gap-[clamp(24px,4vw,56px)]">
            <h1 className="text-[clamp(42px,5vw,68px)] font-bold leading-[0.94] tracking-[-0.03em]">
              {TRACK_RECORD_COPY.tierOneTitleStart}{" "}
              <Accent>{TRACK_RECORD_COPY.tierOneTitleAccent}</Accent>{" "}
              {TRACK_RECORD_COPY.tierOneTitleEnd}
            </h1>
            <p className="text-base leading-[1.75] text-ink-body">
              {TRACK_RECORD_COPY.tierOneLede}
            </p>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-3">
            {LIFETIME_STATS.map((stat) => (
              <article
                key={stat.label}
                className={`rounded-[var(--radius-card)] px-6 py-[26px] ${
                  stat.accent
                    ? "bg-brand-accent text-white"
                    : "border border-ink-cardline bg-panel shadow-[var(--shadow-card)]"
                }`}
              >
                <div className="font-mono text-[clamp(38px,3.4vw,48px)] font-medium leading-none tracking-[-0.02em]">
                  {stat.value}
                </div>
                <div
                  className={`mb-3.5 mt-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                    stat.accent ? "text-white/70" : "text-ink-micro"
                  }`}
                >
                  {stat.label}
                </div>
                <div
                  className={`border-t pt-3 font-mono text-xs ${
                    stat.accent
                      ? "border-white/25 text-white/85"
                      : "border-ink-hairline text-ink-body"
                  }`}
                >
                  {stat.detail}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] gap-3">
            <DealsChart activeTip={activeTip} setActiveTip={setActiveTip} />
            <ProfitChart activeTip={activeTip} setActiveTip={setActiveTip} />
          </div>

          <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-3">
            {ERAS.map((era) => (
              <article
                key={era.numeral}
                className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-ink/12 p-6"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-[30px] italic leading-none text-brand-accent">
                    {era.numeral}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-ink-caption">
                    {era.years}
                  </span>
                </div>
                <h2 className="text-[17px] font-bold leading-[1.2] tracking-[-0.01em]">
                  {era.title}
                </h2>
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-metric)] bg-ink/8">
                  {[
                    ["Exits", era.exits],
                    ["Profit", era.profit],
                    ["Lost money", era.lost],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-panel px-3 py-2.5">
                      <div className="mb-1.5 font-mono text-sm font-medium leading-none">
                        {value}
                      </div>
                      <div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-ink-caption">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[13px] leading-[1.65] text-ink-body">{era.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-3 overflow-x-auto rounded-[var(--radius-card)] border border-ink-hairline bg-panel">
            <div className="min-w-[1040px] tabular-nums">
              <div
                className={`grid ${TABLE_COLUMNS} gap-3 border-b border-ink-hairline bg-band px-5 py-3.5`}
              >
                {YEARLY_TABLE_HEADERS.map((header, index) => (
                  <div
                    key={header}
                    className={`text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-caption ${
                      index ? "text-right" : ""
                    }`}
                  >
                    {header}
                  </div>
                ))}
              </div>
              {ERA_TABLE_BANDS.map((band) => (
                <div key={band.numeral}>
                  <EraBand numeral={band.numeral} label={band.label} />
                  {YEARLY_TABLE_ROWS.slice(band.start, band.end).map((row) => (
                    <YearlyTableRow key={row[0]} row={row} />
                  ))}
                </div>
              ))}
              <YearlyTableRow row={YEARLY_TOTAL_ROW} total />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-8 gap-y-2.5 text-xs leading-[1.65] text-ink/55">
            {TRACK_RECORD_FOOTNOTES.map((footnote) => (
              <p key={footnote.key}>
                <span className="font-mono text-ink">{footnote.key}.</span> {footnote.text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="ssp-container mt-8 px-6">
        <div className="border-t border-ink" />
      </div>

      <section id="tape" className="px-6 pb-10 pt-14">
        <div className="ssp-container">
          <Eyebrow>{TRACK_RECORD_COPY.tierTwoEyebrow}</Eyebrow>
          <div className="mb-9 grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] items-end gap-[clamp(24px,4vw,56px)]">
            <h2 className="text-[clamp(36px,4vw,54px)] font-bold leading-[0.96] tracking-[-0.03em]">
              {TRACK_RECORD_COPY.tierTwoTitleStart}{" "}
              <Accent>{TRACK_RECORD_COPY.tierTwoTitleAccent}</Accent>
            </h2>
            <div>
              <p className="mb-[22px] text-base leading-[1.75] text-ink-body">
                {TRACK_RECORD_COPY.tierTwoLede}
              </p>
              <button
                type="button"
                data-testid="button-download-csv"
                onClick={downloadCsv}
                className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] bg-brand-accent px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-accent-hover transition hover:-translate-y-px hover:bg-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                {TRACK_RECORD_COPY.csvButton} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-px overflow-hidden rounded-[var(--radius-card)] border border-ink-hairline bg-ink-hairline">
            {[
              ["Realized exits", String(platformSummary.count), ""],
              ["Net profit, deal level", formatTapeCompactMoney(platformSummary.profit), "text-gain"],
              ["Deployed", formatTapeCompactMoney(platformSummary.deployed), ""],
              ["Median hold", `${platformSummary.hold}d`, ""],
            ].map(([label, value, tone]) => (
              <div key={label} className="bg-paper px-5 py-6">
                <div
                  className={`mb-2 font-mono text-[clamp(26px,2.4vw,34px)] font-medium leading-none tracking-[-0.02em] ${tone}`}
                >
                  {value}
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-micro">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-[18px] mt-7 flex flex-wrap items-center justify-between gap-3.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-caption">
              All {platformSummary.count} shown · {platformSummary.losses} lost money · never
              filtered
            </span>
            <label>
              <span className="sr-only">Sort deals</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as PlatformSort)}
                data-testid="select-sort"
                className="min-h-11 cursor-pointer rounded-[var(--radius-pill)] border border-ink-hairline bg-panel px-3.5 text-xs font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                {PLATFORM_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-3.5">
            {sortedDeals.map((deal) => {
              const loss = deal.net < 0;
              const resultTone = loss ? "text-loss" : "text-gain";
              return (
                <article
                  key={deal.id}
                  data-testid={`card-deal-${deal.id}`}
                  className="flex min-w-0 flex-col gap-4 rounded-[var(--radius-card)] border border-ink-cardline bg-panel p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-[3px] hover:border-ink/12 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-bold leading-[1.25]">{deal.address}</h3>
                      <p className="mt-0.5 text-xs text-ink-caption">
                        {deal.city}, {deal.st}
                      </p>
                    </div>
                    {deal.wholesale ? (
                      <span className="shrink-0 rounded-[var(--radius-status)] bg-white/15 px-2 py-1 text-center text-[8px] font-bold uppercase leading-[1.3] tracking-[0.07em] text-white">
                        Wholesale /<br />
                        Assignment
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink/55">
                    <span className="rounded-[var(--radius-pill)] border border-ink/12 px-2.5 py-1">
                      {deal.capital}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-metric)] bg-ink/7">
                    <div className="bg-paper px-3 py-2.5">
                      <div className={`mb-1.5 font-mono text-sm font-medium leading-none ${resultTone}`}>
                        {formatTapeMoney(deal.net)}
                      </div>
                      <div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-ink-caption">
                        Net profit
                      </div>
                    </div>
                    <div className="bg-paper px-3 py-2.5">
                      <div className={`mb-1.5 font-mono text-sm font-medium leading-none ${resultTone}`}>
                        {deal.wholesale ? "—" : `${((deal.net / deal.allIn) * 100).toFixed(1)}%`}
                      </div>
                      <div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-ink-caption">
                        Margin on basis
                      </div>
                    </div>
                    <div className="bg-paper px-3 py-2.5">
                      <div className="mb-1.5 font-mono text-sm font-medium leading-none">
                        {deal.days}d
                      </div>
                      <div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-ink-caption">
                        Days held
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-ink-hairline pt-3 font-mono text-[11px] text-ink-body">
                    <span>
                      <span className="text-ink-caption">Buy </span>
                      {formatTapeCompactMoney(deal.buy)}
                    </span>
                    <span>
                      <span className="text-ink-caption">All-in </span>
                      {deal.wholesale ? "—" : formatTapeCompactMoney(deal.allIn)}
                    </span>
                    <span>
                      <span className="text-ink-caption">Sale </span>
                      {formatTapeCompactMoney(deal.sale)}
                    </span>
                  </div>
                  <div className="-mt-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-caption">
                    Closed {formatTapeDate(deal.sold)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="px-6 pb-16 pt-8">
        <div className="ssp-container border-t border-ink-hairline pt-6">
          {/* TODO: counsel review */}
          <p className="max-w-[980px] text-[11px] leading-[1.7] text-ink-caption">
            {TRACK_RECORD_COPY.disclosure}
          </p>
        </div>
      </div>
    </Layout>
  );
}
