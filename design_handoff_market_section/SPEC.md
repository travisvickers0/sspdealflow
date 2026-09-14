# Home → Market section ("Early in the cycle") — implementation spec

Adds one new section to the sspdealflow.com home page (`client/src/pages/Home.tsx`), placed between the **Who We Are** section and the **Current Inventory** section. It replaces the reserved dashed placeholder slot.

Source of the content: the September 7, 2026 foreclosure research report (working, unaudited). Design reference: `SSP Deal Flow.dc.html` (desktop) and `SSP Mobile Mockups.dc.html` (390px, Home page, same position).

---

## 1. Data

Hard-code as a module-level const in the section's file. No API, no CMS.

```ts
const MARKET_STATS = [
  { v: "+43%",    label: "Active inventory", sub: "YoY · ICE, July" },
  { v: "27.5%",   label: "REO discount",     sub: "to comps · ICE, June" },
  { v: "227,548", label: "H1 2026 filings",  sub: "+21% · ATTOM" },
];

// order matters: descending. First row is the accent-colored row.
const MARKET_BARS = [
  { label: "FHA auction volume", pct: 47 },
  { label: "Active inventory",   pct: 43 },
  { label: "H1 repossessions",   pct: 33 },
  { label: "REOs, July",         pct: 23 },
  { label: "Completed auctions", pct: 23 },
  { label: "Filings, July",      pct: 10 },
  { label: "Starts, July",       pct: 10 },
];
// bar width = pct / 47 * 100 (max value normalizes to full track)

const MARKET_STATES = [
  { abbr: "GA", v: "+52%" }, { abbr: "NC", v: "+47%" }, { abbr: "FL", v: "+33%" },
  { abbr: "TN", v: "+24%" }, { abbr: "AL", v: "+21%" }, { abbr: "TX", v: "+20%" },
];
```

Every number above is verbatim from the research report. **Do not round, recompute, re-derive, or "update" any of them.** If a figure looks wrong, stop and ask — these are attributed to third-party publications.

## 2. Copy (verbatim — do not rewrite)

Eyebrow: `The Market · Early in the cycle`

Heading: `Every national foreclosure indicator is up on the year.` — with the final word `year.` in the italic serif accent treatment (`font-family: Instrument Serif; font-style: italic; font-weight: 400; color: #e8432d`), same pattern as the existing home headings.

Body paragraph 1:
> More properties reaching foreclosure and bank ownership means more acquisitions worth evaluating. The advantage is selectivity: capital follows qualified opportunities, not a requirement to keep buying.

Body paragraph 2:
> The counterweight matters too. ICE reports serious delinquencies fell for a fifth month in July, so existing inventory is expanding while fresh distress eases. A 27.5% REO discount to comparable sales is an entry price, not a renovation margin.

Chart labels: `Year-over-year change · seven measures` (left), `ATTOM · Auction.com · ICE` (right).

States block label: `Where it overlaps with SSP · H1 2026 filings, YoY` (desktop) / `Where it overlaps with SSP · H1 filings, YoY` (mobile, shorter to avoid a wrap).

CTA: `Read the full research report →`

Disclosure footnote (required — do not drop or shorten):
> Separate datasets, populations and periods (July 2026, Q2 2026, H1 2026). Read as direction, not one additive total. Sourcing signals, not investment approvals; a growing market still requires competitive buying discipline. Research as of September 7, 2026.

The mobile variant may use the shortened footnote:
> Separate datasets, populations and periods (July 2026, Q2 2026, H1 2026). Read as direction, not one additive total. Sourcing signals, not investment approvals. Research as of September 7, 2026.

## 3. Tokens used

All already defined in `client/src/index.css`. No new tokens.

| Role | Value |
|---|---|
| Page background | `#f7f4ef` |
| Card surface | `#fff`, border `1px solid rgba(13,12,11,0.06)`, shadow `0 2px 12px rgba(0,0,0,0.04)` |
| Ink | `#0d0c0b` |
| Muted ink | `rgba(13,12,11,0.62)` |
| Faint ink (labels/footnotes) | `rgba(13,12,11,0.3)` / `rgba(13,12,11,0.42)` |
| Accent | `#e8432d` |
| Positive | `#22c55e` |
| Hairline | `rgba(13,12,11,0.10)` |
| Bar track | `#f1ede6` |
| Chip | bg `#0d0c0b`, text `#f0ebe3` |

Type: `DM Sans` body/headings, `DM Mono` all numerals and eyebrow/label micro-type, `Instrument Serif` italic for the accent word only.

## 4. Desktop layout (≥1024px)

Section: `padding: 0 24px 80px`. Inner: `max-width: 1360px; margin: 0 auto`, white card, `border-radius: 24px; padding: 56px 48px`.

Card body: `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px,100%),1fr)); gap: 56px; align-items: start`.

**Left column**
1. Eyebrow — 11px / 600 / `0.14em` uppercase / accent.
2. Heading — `clamp(32px,3.4vw,44px)` / 700 / `-0.025em` / line-height 1.02.
3. Two body paragraphs — 15px / line-height 1.75 / muted / `text-wrap: pretty`.
4. Stat trio — `grid-template-columns: repeat(3, minmax(0,1fr))`, `gap: 1px` over a `rgba(13,12,11,0.10)` background with a matching 1px border and `border-radius: 16px; overflow: hidden` (the hairline-through-gap pattern used elsewhere on the page). Cells `background:#f7f4ef; padding:18px 14px`. Value `DM Mono clamp(22px,2vw,28px)/500`, label 10px uppercase, sub 11px faint. **Must be a fixed 3-track grid — `auto-fit` produced an empty painted cell at ~900px.**
5. Text link CTA — 13px / 600 / ink, `→` suffix. Routes to the research report (see §7).

**Right column**
1. Two mono micro-labels on one baseline row, space-between, wrap allowed.
2. Seven bar rows, `gap: 10px`. Each row: `display:grid; grid-template-columns: minmax(0,1.2fr) minmax(0,2fr) 52px; align-items:center; gap:12px` — label / track / value. Track `height:22px; background:#f1ede6; border-radius:6px; overflow:hidden`; fill `height:100%; border-radius:6px; width: <normalized>%`. Row 1 fill and value are `#e8432d`; all others `#0d0c0b`. Value is right-aligned `DM Mono 13px/500`.
3. Divider `1px solid rgba(13,12,11,0.08)`, `margin-top:28px; padding-top:22px`.
4. States label + chip row (`display:flex; flex-wrap:wrap; gap:8px`). Chip: `padding:8px 12px; border-radius:999px`, abbreviation in `#f0ebe3`, percentage in `#22c55e`, both `DM Mono 11px`.
5. Footnote — 11px / line-height 1.7 / `rgba(13,12,11,0.42)`.

## 5. Tablet (768px)

The `auto-fit` card grid collapses to one column at 768px on its own; left column stacks above right. Card padding steps down to roughly `40px 28px`. Keep the stat trio at 3 tracks; reduce value type to the bottom of the clamp. Nothing else changes.

## 6. Mobile (375–390px)

Match `SSP Mobile Mockups.dc.html` → Home → the market card.

- Section wrapper `padding: 0 20px 44px`; card `border-radius: 20px; padding: 28px 20px`.
- Heading 26px / 700 / `-0.025em` / line-height 1.05.
- Body 15px / line-height 1.7.
- Stat trio becomes **2 columns**, third cell spans both (`grid-column: span 2`). Values `DM Mono 24px`.
- Bars restack: label and value on their own baseline row above the track (`justify-content: space-between`), track `height: 14px; border-radius: 5px`. Same order, same colors, same normalization.
- Chips unchanged (they wrap to two rows).
- CTA becomes a full-width outlined button: `width:100%; height:48px; border-radius:999px; border:1px solid rgba(13,12,11,0.12)`; 14px / 600. Tap target ≥44px — required.
- Shortened footnote variant.

No horizontal scroll at 375px. No fixed widths anywhere in the section.

## 7. The CTA target

`Read the full research report →` needs a destination. Two options, client decision:

1. **New `/research` route** holding the full report (recommended). Until it exists, the link is disabled/omitted rather than pointing at a 404.
2. Gate the report behind Request Access and point the CTA at `/qualify`.

Do not ship a dead link. If neither is decided, render the section without the CTA.

## 8. Compliance

- The section describes market conditions only. It must not state or imply a return, a yield, or a projection for the Fund or for any investor.
- Keep the disclosure footnote adjacent to the data, not moved to the page footer.
- The report is unaudited working research. Attribution to ATTOM / Auction.com / ICE stays visible in the chart header.
- The ICE counterweight sentence in paragraph 2 is not optional — removing it turns balanced research into a one-sided growth claim, which is the exact risk securities counsel flagged for offering surfaces.

## 9. Acceptance checks

- [ ] Section sits between Who We Are and Current Inventory on `/`.
- [ ] Reserved dashed placeholder removed.
- [ ] Stat trio shows 3 cells with no empty painted cell at 900px, 1024px, 1280px, 1440px.
- [ ] Seven bars in the documented order; FHA row is the only accent row; widths normalize to 47% = full.
- [ ] Six state chips, percentages in green.
- [ ] Both body paragraphs and the full footnote present, verbatim.
- [ ] At 375px: no horizontal scroll, CTA is full width and ≥44px tall, stat trio is 2+1.
- [ ] No new CSS tokens, no new fonts, no new dependencies.
- [ ] Typecheck clean.
