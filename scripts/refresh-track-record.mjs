#!/usr/bin/env node
/**
 * Refresh the Track Record tape (client/src/data/platform-deals.json) from the
 * SSP Dashboard's realized P&L.
 *
 * Usage:
 *   node scripts/refresh-track-record.mjs <portfolio-pnl.json> [--write]
 *
 * <portfolio-pnl.json> is the SSP Dashboard's portfolio P&L report: the body of
 * GET /api/portfolio-pnl on the dashboard, or the output of its `portfolio_pnl`
 * MCP tool. It must have a `deals` array.
 *
 * What it does:
 *   - Adds every SOLD deal that is not on the tape yet (matched by street address).
 *   - Refreshes rows already on the tape from the dashboard (net profit, dates, hold,
 *     purchase, capital), keeping their address text, city and wholesale flag. Where
 *     the dashboard's all-in cost is lower than the published one (costs not entered
 *     in the dashboard), the published all-in cost is kept.
 *   - Prints every change, and the figures the hand-kept parts of track-record.ts
 *     need: deals, losers, deal-level profit and SSP's share (after JV splits) by year.
 *
 * Without --write it only prints what it would do.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const tapePath = path.resolve(here, "../client/src/data/platform-deals.json");

const [, , inputPath, ...flags] = process.argv;
if (!inputPath) {
  console.error("Usage: node scripts/refresh-track-record.mjs <portfolio-pnl.json> [--write]");
  process.exit(1);
}
const write = flags.includes("--write");

let report = JSON.parse(fs.readFileSync(inputPath, "utf8"));
// The MCP tool wraps the report as [{ type: "text", text: "<json>" }].
if (Array.isArray(report) && report[0]?.type === "text") report = JSON.parse(report[0].text);
if (!Array.isArray(report.deals)) {
  console.error("No `deals` array in the input. Pass the dashboard's portfolio P&L report.");
  process.exit(1);
}

const tape = JSON.parse(fs.readFileSync(tapePath, "utf8"));
const key = (street) => String(street).toLowerCase().replace(/[^a-z0-9]/g, "");
const onTape = new Map(tape.map((row) => [key(row.address), row]));

const SOURCE = { HUD: "HUD foreclosure", REO: "Bank REO", AUCTION: "Foreclosure auction" };
const CAPITAL = { LOAN_FLIP: "Lender-financed", EQUITY_JV: "JV equity", CASH_ONLY: "Company cash" };

function toRow(deal, id) {
  const buy = Math.round(deal.purchasePrice);
  const allIn = Math.round(deal.purchasePrice + deal.totalCosts);
  const net = Math.round(deal.netProfit);
  return {
    id,
    address: deal.street,
    city: deal.city,
    st: deal.state,
    source: SOURCE[deal.dealType] ?? "HUD foreclosure",
    capital: CAPITAL[deal.capitalStructure] ?? "Company cash",
    buy,
    allIn,
    net,
    // Gross sale is not in the P&L report; the tape has always shown all-in + net.
    sale: allIn + net,
    days: deal.daysHeld,
    sold: deal.soldDate,
    bought: deal.acquisitionDate,
    // Same-day or next-day assignments and double closings.
    wholesale: deal.daysHeld != null && deal.daysHeld <= 3,
  };
}

const sold = report.deals
  .filter((d) => d.status === "SOLD" && d.isRealized && d.soldDate)
  .sort((a, b) => a.soldDate.localeCompare(b.soldDate) || key(a.street).localeCompare(key(b.street)));

const problems = [];
const changes = [];
const added = [];
const kept = new Map(tape.map((row) => [key(row.address), row]));
let nextId = Math.max(-1, ...tape.map((row) => row.id)) + 1;
const byYear = {};

for (const deal of sold) {
  const missing = ["purchasePrice", "totalCosts", "netProfit", "daysHeld", "acquisitionDate"].filter((f) => deal[f] == null);
  if (missing.length) {
    problems.push(`${deal.street}: missing ${missing.join(", ")}; left as it is`);
    continue;
  }
  const row = onTape.get(key(deal.street));
  if (row) {
    const fresh = toRow(deal, row.id);
    Object.assign(fresh, { address: row.address, city: row.city, st: row.st, wholesale: row.wholesale || fresh.wholesale });
    if (fresh.allIn < row.allIn) fresh.allIn = row.allIn;
    fresh.sale = fresh.allIn + fresh.net;
    const diffs = ["net", "allIn", "sold", "days", "source", "capital"].filter((f) =>
      typeof row[f] === "number" ? Math.abs(row[f] - fresh[f]) > 1 : row[f] !== fresh[f],
    );
    if (diffs.length) changes.push(`${row.address}: ` + diffs.map((f) => `${f} ${row[f]} -> ${fresh[f]}`).join("; "));
    kept.set(key(row.address), fresh);
  } else {
    const fresh = toRow(deal, nextId++);
    added.push(fresh);
    kept.set(key(fresh.address), fresh);
  }
  const year = deal.soldDate.slice(0, 4);
  byYear[year] ??= { deals: 0, dealProfit: 0, sspShare: 0, losers: 0, purchase: 0, days: 0 };
  const y = byYear[year];
  y.deals += 1;
  y.dealProfit += deal.netProfit;
  y.sspShare += deal.takeHomeProfit ?? deal.netProfit;
  y.losers += deal.netProfit < 0 ? 1 : 0;
  y.purchase += deal.purchasePrice;
  y.days += deal.daysHeld;
}
for (const row of tape) {
  if (!sold.some((d) => key(d.street) === key(row.address))) problems.push(`${row.address}: on the tape but not sold in the dashboard; kept`);
}

const next = [...kept.values()].sort((a, b) => b.sold.localeCompare(a.sold) || b.id - a.id);

console.log(`Tape: ${tape.length} deals. Dashboard sold: ${sold.length}. New: ${added.length}.`);
for (const row of added) console.log(`  + ${row.sold}  ${row.address}, ${row.city} ${row.st}  net ${row.net}`);
if (changes.length) {
  console.log("\nPublished rows updated to match the dashboard:");
  for (const c of changes) console.log("  ~ " + c);
}
console.log("\nPlatform-era deals by year of sale (for the 2025/2026 rows in track-record.ts):");
for (const [year, y] of Object.entries(byYear)) {
  console.log(
    `  ${year}: ${y.deals} deals, ${y.losers} losing, deal-level profit ${Math.round(y.dealProfit)}, ` +
      `SSP share ${Math.round(y.sspShare)}, purchase volume ${Math.round(y.purchase)}, ` +
      `average days held ${Math.round(y.days / y.deals)}`,
  );
}
if (problems.length) {
  console.log("\nNeeds a look:");
  for (const p of problems) console.log("  - " + p);
}

if (write) {
  fs.writeFileSync(tapePath, JSON.stringify(next));
  console.log(`\nWrote ${next.length} deals to ${path.relative(process.cwd(), tapePath)}.`);
} else {
  console.log("\nDry run. Add --write to update the tape.");
}
