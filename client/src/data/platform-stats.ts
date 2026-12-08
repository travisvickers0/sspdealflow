import rawDeals from "@/data/platform-deals.json";
import type { PlatformDeal } from "@/data/track-record";

/**
 * Figures for the platform-era record (every deal tracked in the SSP Dashboard,
 * Sep 2025 onward), computed from the tape in platform-deals.json so the
 * homepage, About, sign-in pages and Track Record always agree.
 *
 * To bring the tape up to date: node scripts/refresh-track-record.mjs <portfolio-pnl.json> --write
 * then update PLATFORM_AS_OF below and the hand-kept yearly figures in track-record.ts.
 */
export const PLATFORM_AS_OF = "Dec 8, 2026";

const deals = rawDeals as PlatformDeal[];

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const formatMonth = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

// Wholesale assignments close in a day or two; they are left out of hold-time figures.
const holds = deals.filter((d) => !d.wholesale).map((d) => d.days);
const soldDates = deals.map((d) => d.sold).sort();
const jv = deals.filter((d) => d.capital === "JV equity");
const latestYear = soldDates[soldDates.length - 1].slice(0, 4);

export const PLATFORM = {
  exits: deals.length,
  netProfit: deals.reduce((sum, d) => sum + d.net, 0),
  medianProfit: Math.round(median(deals.map((d) => d.net))),
  medianHoldDays: Math.round(median(holds)),
  avgHoldDays: Math.round(holds.reduce((sum, d) => sum + d, 0) / holds.length),
  losses: deals.filter((d) => d.net < 0).length,
  profitable: deals.filter((d) => d.net > 0).length,
  allInBasis: deals.reduce((sum, d) => sum + d.allIn, 0),
  hudSourced: deals.filter((d) => d.source === "HUD foreclosure").length,
  jvDeals: jv.length,
  jvNetProfit: jv.reduce((sum, d) => sum + d.net, 0),
  states: new Set(deals.map((d) => d.st)).size,
  latestYear,
  closedInLatestYear: deals.filter((d) => d.sold.startsWith(latestYear)).length,
  firstSold: soldDates[0],
  lastSold: soldDates[soldDates.length - 1],
  /** e.g. "Sep 2025–Dec 2026" */
  span: `${formatMonth(soldDates[0])}–${formatMonth(soldDates[soldDates.length - 1])}`,
} as const;
