import rawDeals from "@/data/platform-deals.json";
import type { PlatformDeal } from "@/data/track-record";

type InventoryState = {
  state: string;
  status: string;
};

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AZ: "Arizona", CO: "Colorado", FL: "Florida", GA: "Georgia",
  IA: "Iowa", IN: "Indiana", KS: "Kansas", KY: "Kentucky", MS: "Mississippi",
  NC: "North Carolina", NY: "New York", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  SC: "South Carolina", TN: "Tennessee", TX: "Texas", VA: "Virginia",
};

const platformDeals = rawDeals as PlatformDeal[];

export const LIFETIME_RECORD = {
  exits: 854,
  flips: 828,
  cabins: 23,
  lots: 3,
  profitToSSP: 9_064_484,
  yearsProfitable: "12 of 12",
  asOf: "2026-12-08",
} as const;

export const PLATFORM_RECORD = {
  exits: platformDeals.length,
  netProfit: platformDeals.reduce((total, deal) => total + deal.net, 0),
  losses: platformDeals.filter((deal) => deal.net < 0).length,
  // The bundled verified tape has all-in basis, but no portfolio_pnl
  // totalCapitalDeployed field. Do not present basis as deployed capital.
  totalCapitalDeployed: undefined,
} as const;

export function getHomepageStates(properties: readonly InventoryState[]) {
  const counts = new Map<string, number>();
  const add = (state: string) => {
    const code = state.trim().toUpperCase();
    if (!code) return;
    counts.set(code, (counts.get(code) ?? 0) + 1);
  };

  platformDeals.forEach((deal) => add(deal.st));
  properties
    .filter((property) => property.status !== "SOLD" && property.status !== "archived")
    .forEach((property) => add(property.state));

  return Array.from(counts.entries())
    .sort(([codeA, countA], [codeB, countB]) => countB - countA || codeA.localeCompare(codeB))
    .map(([code]) => ({ code, name: STATE_NAMES[code] ?? code }));
}