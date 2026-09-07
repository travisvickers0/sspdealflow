# Replit prompt — /track-record

Implement the /track-record page from `docs/design/track-record/`. Open `SSP Track Record Mockups.dc.html` in a browser for desktop (1440) and mobile (390) references; read `SPEC.md` for exact behavior. Reuse the existing site nav, footer, fonts and tokens (DM Sans, DM Mono, Instrument Serif, Bebas Neue logo; ink #0d0c0b, paper #f7f4ef, accent #e8432d).

Copy every string and number verbatim from `SSP Track Record Page.dc.html` — do not paraphrase, round, or invent figures. Yearly data lives in the `years/totals/tn/profit/losers` arrays and the `T` table in that file's script. Tier 2 reads `platform-deals.json` (copy to `client/src/data/platform-deals.json`).

Page order, top to bottom:
1. Nav (existing component, "Track Record" active).
2. Tier 1 header: eyebrow, H1, intro paragraph.
3. Four stat cards (824 / $8.69M red card / 12 of 12 / 21%).
4. Two bar charts side by side: "Deals sold by year" (stacked, flips ink + TN builds red) and "Profit to SSP by year" (red). Hover or tap a bar shows a tooltip with year, deals, profit, losers. Tooltips clamp left for the first two bars and right for the last two.
5. Four era cards (I–IV) with 3-cell mini stat grid.
6. Yearly table with era band rows and a Total row; horizontal scroll on narrow screens (min-width 1040px inside a rounded container).
7. Footnotes a–e in a two-column grid.
8. Full-width 1px ink rule.
9. Tier 2 header with "Download the 80-deal CSV" button (generates CSV client-side from the JSON; columns listed in SPEC.md).
10. Four summary stats computed from the JSON: count, net profit (green), deployed (sum of all_in), median hold (excluding wholesale deals).
11. Sort select (Newest close / Lowest margin / Highest margin / Largest net profit / Shortest hold) and the "All 80 shown · 7 lost money · never filtered" label.
12. Deal card grid, auto-fill minmax(300px,1fr). Losses in #a3201a, gains in #16a34a. Wholesale deals show a badge and "—" for all-in and margin.
13. Footer disclosure paragraph.

Responsive: single content column, max-width 1360px, 24px side padding. Grids use auto-fit so they collapse to one column at 390px without breakpoint-specific markup. Nav collapses to logo + hamburger below 768px.

Add data-testid attributes: button-download-csv, select-sort, card-deal-{id}.
