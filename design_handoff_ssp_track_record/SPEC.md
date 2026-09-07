# /track-record spec

## Tokens
- Paper #f7f4ef · Ink #0d0c0b · Accent #e8432d · Table head #ede9e1 · White cards #fff
- Loss red #a3201a · Gain green #16a34a
- Muted text: rgba(13,12,11,0.62); labels rgba(13,12,11,0.36–0.5); hairlines rgba(13,12,11,0.06–0.12)
- Fonts: DM Sans (body, 400–700), DM Mono (numbers, eyebrows, table), Instrument Serif italic (accent words, era numerals), Bebas Neue (logo)
- Radius: cards 20px, mini-grids 10px, pills 999px, button 12px
- Card shadow 0 2px 8px rgba(0,0,0,0.04); hover 0 20px 48px rgba(0,0,0,0.10) + translateY(-3px)

## Layout
- Content column max 1360px, 24px side padding, container-query based clamps: H1 clamp(42px,5vw,68px), H2 clamp(36px,4vw,54px), stat numbers clamp(38px,3.4vw,48px)
- Grids (all auto-fit, so they wrap naturally):
  - Header: minmax(380px,1fr), 2 cols desktop / 1 mobile
  - Stat cards: minmax(230px,1fr) → 4 / 2 / 1
  - Charts: minmax(460px,1fr) → 2 / 1
  - Era cards: minmax(270px,1fr) → 4 / 2 / 1
  - Footnotes: minmax(400px,1fr)
  - Tier 2 stats: minmax(150px,1fr), 1px gap on a rgba(13,12,11,0.10) background (hairline grid)
  - Deal cards: auto-fill minmax(300px,1fr), 14px gap
- Table: container has overflow-x:auto; inner min-width 1040px; 9 columns 1.2fr 0.6fr 1fr 1.1fr 0.6fr 0.8fr 1fr 1.2fr 1fr; tabular-nums

## Charts
- Height 200px; gridlines at 0/50/100%; baseline 1px ink
- Chart 1 scale 0–180 deals; bar = TN builds (red, top) stacked on flips (ink)
- Chart 2 scale $0–$1.5M; red bars
- Labels ’15…’26; 2026 gets a red "Jan–Aug" sub-label
- Tooltip: ink bg, #f0ebe3 text, DM Mono 11px, year in red; shown on hover and on click/tap (mobile); one open at a time

## Yearly data (Tier 1)
Years 2015–2026. Arrays in the page script: totals, tn (TN builds/lots), profit (to SSP, after JV splits), losers. Table T has: year, footnote letter, deals, TN, profit, losing, loss rate, avg profit/deal, purchase volume, avg days held. Era bands: I 2015–2018, II 2019–2021, III 2022–2025, IV 2025–. Total row: 824 · 26 · $8,694,423 · 173 · 21.0% · $10,551 · $52,553,765 · —.

## Tier 2 data (platform-deals.json)
Fields: id, address, city, st, source, capital, wholesale (bool), buy, allIn, sale, net, days, sold (YYYY-MM-DD).
- margin = net / allIn × 100, 1 decimal; "—" for wholesale
- Summary: count; net profit = Σnet; deployed = ΣallIn; median hold over non-wholesale days
- Sorts: newest (sold desc), marginLow, marginHigh, profitHigh (net desc), holdLow (days asc)
- CSV columns: address,city,state,source,capital,purchase,all_in,sale,net_profit,margin_on_basis,days_held,closed · filename ssp-verified-tape-80-deals.csv
- Compact money: ≥$1M → $x.xxM, ≥$1k → $xxxk; negatives use a true minus (−)

## Deal card
Address (15/700) + city, state; wholesale badge top-right when applicable; capital pill; 3-cell grid (Net profit, Margin on basis, Days held) colored by sign; Buy / All-in / Sale row; "Closed Mon D, YYYY".

## Copy
All copy is in `SSP Track Record Page.dc.html`. Ship verbatim, including footnotes a–e and the footer disclosure. Management-prepared, unaudited language must stay.
