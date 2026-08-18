# Handoff: sspdealflow.com public site rebuild

## Overview

A rebuild of the ten public marketing routes for **sspdealflow.com**, the public face of Southern Specialty Properties, LLC (SSP) — a Georgia-based foreclosure acquisition and renovation operating company.

The existing site shows deals well but does not answer the first question a serious investor, lender, or partner asks: *who is Southern Specialty Properties, and why should I believe your numbers?* This rebuild answers that above the fold and proves it below. Company identity comes first, deals second — that is the structural change.

Target repo: `travisvickers0/sspdealflow`, branch `main`, read at tree `b8a1113f8aa1` on 2026-08-18.

## About the design files

`SSP Deal Flow.dc.html` in this bundle is a **design reference created in HTML** — a prototype showing intended look, copy, and behavior. It is not production code to copy directly.

The task is to **recreate these designs in the existing codebase**: React 18 + TypeScript, Vite, wouter routing, Tailwind CSS v4, shadcn/ui (New York style), lucide-react icons, React Query for server state. Use the established patterns in `client/src/pages/` — do not introduce a new styling approach.

The prototype uses inline styles because of the authoring environment. **Every value in it maps to a token that already exists in `client/src/index.css`.** Translate inline styles to Tailwind arbitrary-value utilities matching the conventions already used in `TrackRecord.tsx` and `PropertyCard.tsx` (e.g. `text-[rgba(13,12,11,0.62)]`, `rounded-[20px]`, `font-mono`). No Tailwind config change and no new CSS variables are required.

The prototype is a single file with an internal page switcher. In the real app each page is its own route component wrapped in `<Layout>`.

## Fidelity

**High-fidelity.** Final colors, typography, spacing, copy, and interactions. Recreate pixel-perfectly using the codebase's existing utilities. All copy is final — do not rewrite it.

---

## Build order

Sequenced so risk rises as confidence does. Steps 1–4 touch nothing that exists.

| # | Task | Route | Risk | Notes |
|---|---|---|---|---|
| 1 | **Fix ROI labeling** | `/track-record` | Low | See "Critical fix" below. Do this first — it is a live diligence liability. |
| 2 | `content.ts` | — | None | All §"Verified numbers" data in one typed module. |
| 3 | **About** | `/about` | None | New route. The priority page — the gap the rebuild exists to close. |
| 4 | **Development** | `/development` | None | New route. |
| 5 | **Submit a Deal** | `/submit-a-deal` | None | New route. Posts via existing `server/services/resend.ts`. |
| 6 | Track Record filters + CSV | `/track-record` | Medium | Rewrites an existing page against real `closed_deals` rows. |
| 7 | Nav + footer | — | Medium | `Layout.tsx`: three new nav items, footer columns, legal block. |
| 8 | Home | `/` | High | Highest traffic, 40KB of working code. Apply as reorder + new sections, not a rewrite. |
| 9 | Deals public teaser | `/properties` | Decision needed | Currently behind `ProtectedRoute`. See "Open decisions." |

---

## Critical fix — do this first

`client/src/pages/TrackRecord.tsx` currently computes and publishes the **arithmetic mean** of `annualizedRoi`, labeled "Avg Annualized ROI":

```ts
avgRoi: (deals.reduce((sum, d) => sum + (d.annualizedRoi ?? 0), 0) / deals.length).toFixed(1)
```

The mean is inflated by a single extreme outlier deal (mean 135.7% vs median 105%). Publishing the mean is technically true and practically indefensible under lender diligence.

**Required changes:**

1. Compute and display **median** deal ROI, not mean. Label it `Median Deal ROI`.
2. Add visible microcopy wherever ROI appears: *"Net profit as a percentage of cash deployed on the deal, realized at sale. Not annualized. Average hold 99 days."* A 105% figure with no definition reads as a scam; with a definition it reads as leverage math, which is what it is.
3. `profitPct` currently returns `100` when `deals` is empty. Return `0` or `—`.
4. Add `Updated <date>` in small mono type under the stat band.
5. Add the past-performance disclaimer adjacent to the stat band.

---

## Design tokens

All already defined in `client/src/index.css`. Use the CSS variable or the matching Tailwind arbitrary value — never a new hex.

### Cream / editorial palette (all marketing surfaces)

| Token | Value | Use |
|---|---|---|
| `--cream-base` | `#f7f4ef` | Page background |
| `--cream-alt` | `#ede9e1` | Alternating section bands, table headers |
| `--cream-surface` | `#fffcf7` | — |
| `#ffffff` | `#ffffff` | Cards on cream |
| `--cream-ink` | `#0d0c0b` | Primary text |
| `--cream-ink-muted` | `rgba(13,12,11,0.62)` | Body copy |
| `--cream-ink-soft` | `rgba(13,12,11,0.42)` | Captions, microcopy, table meta |
| — | `rgba(13,12,11,0.3)` | Stat labels |
| `--cream-border` | `rgba(13,12,11,0.1)` | Hairlines, grid gaps, section rules |
| — | `rgba(13,12,11,0.06)` | Card borders, row dividers |

### Dark luxury palette (deal detail, marketplace, portal, footer, dialogs)

| Token | Value | Use |
|---|---|---|
| `--bg-hex` | `#0f0e0d` | Page background |
| `--surface-hex` | `#181614` | Cards |
| `--surface-2-hex` | `#201e1b` | Inset stat tiles |
| `--line` | `#2a2724` | Borders, grid gaps |
| `--line-light` | `#353129` | Card border on hover |
| `--text-primary` | `#f0ebe3` | Headings, numbers |
| `--text-secondary` | `#a89e91` | Body copy |
| `--text-tertiary` | `#6b6158` | Labels, microcopy |

Note: `Home.tsx`'s state ticker band uses `#0d0c0b`; the marketplace and deal detail use `#0f0e0d`. Keep both as they are.

### Accent and status

| Token | Value | Use |
|---|---|---|
| `--accent-hex` | `#e8432d` | Brand red — eyebrows, italic accent word, logo brackets, primary dark CTA |
| `--accent-hover-hex` | `#d63520` | Link hover |
| — | `rgba(232,67,45,0.06)` | Accent pill fill on cream |
| — | `rgba(232,67,45,0.16)` | Accent pill border on cream |
| — | `#16a34a` | Positive money on cream |
| `--green-hex` | `#22c55e` | Positive money on dark, `OPEN` status |
| `--blue-hex` | `#3b82f6` | `COMMITTED` / `FUNDED` status |
| — | `#2563eb` | `JV` structure badge text |
| `--amber-hex` | `#f59e0b` | `SOLD` status |
| — | `#b45309` | `Cash` structure badge text |

Losses use `--accent-hex` (`#e8432d`) for both the profit figure and the ROI figure in a Track Record row.

### Typography

Four families, all already loaded and self-hostable from `docs/fonts/`.

| Family | Use | Never |
|---|---|---|
| **DM Sans** | All UI and body copy. Weights 400/500/600/700. | Numbers |
| **DM Mono** | **Every number without exception** — stats, money, ROI, days, dates, state ticker, eyebrow dates. Weights 400/500. | Body copy |
| **Instrument Serif Italic** | Exactly **one accent word per hero headline**. Weight 400. Also pull quotes on About. | Anything else |
| **Bebas Neue** | The `[SSP DEAL FLOW]` logo only, red brackets. | Anything else |

**Type scale:**

| Role | Size | Weight | Tracking | Leading |
|---|---|---|---|---|
| Hero H1 | `clamp(52px,6vw,76px)` | 700 | `-0.03em` | `0.88` |
| Page H1 | `clamp(44px,5vw,66px)` | 700 | `-0.03em` | `0.94` |
| Section H2 | `clamp(36px,4vw,50px)` | 700 | `-0.025em` | `1.0` |
| Sub-section H2 | `clamp(28px,3vw,40px)` | 700 | `-0.025em` | `1.05` |
| Big stat | `clamp(32px,3.2vw,44px)` | 500 mono | `-0.02em` | `1` |
| Medium stat | `clamp(26px,2.4vw,34px)` | 500 mono | `-0.02em` | `1` |
| Body | `16px` | 400 | — | `1.75` |
| Small body | `14px` | 400 | — | `1.7` |
| Eyebrow | `11px` | 600 | `0.14em` | uppercase, accent red |
| Stat label | `10px` | 600 | `0.1em` | uppercase |
| Micro label | `8–9px` | 600 | `0.09em` | uppercase |
| Mono meta | `10px` | 400 mono | `0.1em` | uppercase |

Apply `text-wrap: pretty` to all body paragraphs.

### Number formatting — non-negotiable

| Kind | Format | Example |
|---|---|---|
| Full money | `$` + comma-grouped, no decimals | `$275,744` |
| Compact money | `$Nk` under 1M, `$N.NNM` at/above | `$84k`, `$2.05M` |
| Money range | en dash, both compact | `$38k–$52k` |
| ROI | one decimal + `%` | `105%`, `15.3%` |
| Days | integer + `d` | `99d`, `94d` |
| Date | `MMM D, YYYY` | `Apr 6, 2026` |
| Status | UPPERCASE | `OPEN`, `COMMITTED` |

### Radius, shadow, motion

| Value | Use |
|---|---|
| `20px` | Cards, stat bands, tables, forms |
| `24px` | Full-bleed feature bands (dark math band, hero images) |
| `16px` | Inner grids, nested panels |
| `12px` | Buttons, inputs |
| `10px` | Inset stat tile groups |
| `999px` | Pills, badges, filter chips |
| `0 2px 8px rgba(0,0,0,0.04)` | Card resting shadow on cream |
| `0 20px 48px rgba(0,0,0,0.10)` | Card hover shadow on cream |
| `translateY(-4px)` | Card hover lift |
| `52s linear infinite` | State ticker marquee (`tape-scroll-h`, already in `index.css`) |
| `2s ease-in-out infinite` | Status dot pulse |

---

## Shared components

### Nav (`Layout.tsx`)

Sticky, `top: 0`, `z-50`. Height `68px`. Background `rgba(247,244,239,0.92)` + `backdrop-filter: blur(14px)`. Bottom hairline `rgba(13,12,11,0.10)`. Inner max-width `1360px`, padding `0 24px`.

Three zones: logo left, links center (`gap: 26px`), CTA right.

- **Logo:** `[` + `SSP DEAL FLOW` + `]`. All three spans Bebas Neue at **the same font-size** (`22px` nav, `17px` footer) with `line-height: 1` — the brackets must sit flush with the letters, not above them. Brackets `#e8432d`, wordmark `#0d0c0b` (nav) / `#f0ebe3` (footer), `letter-spacing: 0.08em`, `padding: 0 2px`.
- **Links:** `13px/600`. Active `#e8432d`, inactive `rgba(13,12,11,0.62)`. Order: Deals, Track Record, How It Works, About, Development, Submit a Deal, Contact.
- **CTA:** `Request Access` → `/qualify`. Black pill, `#0d0c0b` bg, white text, `13px/600`, `padding: 11px 20px`, `radius: 12px`. Flips to `#e8432d` on hover.

### Footer (`Layout.tsx`)

`#0f0e0d`, padding `64px 24px 40px`. Four columns (`1.6fr 1fr 1fr 1fr`), bottom rule `#2a2724` after `44px`.

- **Column 1:** logo, then *"A division of Southern Specialty Properties, LLC. National foreclosure acquisition and renovation. Deal-by-deal joint ventures with accredited investors."* then mono meta `Georgia LLC · Est. 2019`.
- **Invest:** Open Deals, Track Record, How It Works, Request Access.
- **Company:** About SSP, Development, Contact.
- **Partners:** Submit a Deal, Privacy Policy, Terms.
- **Legal block** below the rule: *"Past results are not indicative of future performance. Real estate investment involves risk, including loss of principal. Nothing on this site is an offer to sell or a solicitation of an offer to buy any security. Investment opportunities are available to verified accredited investors only."* Right-aligned: `© 2026 Southern Specialty Properties`.

### Accent pill

Inline-flex, `gap: 8px`, bg `rgba(232,67,45,0.06)`, border `1px solid rgba(232,67,45,0.16)`, `radius: 999px`, `padding: 6px 14px`. Contains a `6px` `#e8432d` dot with the 2s pulse, then mono `10px/500`, `letter-spacing: 0.1em`, uppercase, `#e8432d`. Text: `ACCREDITED INVESTORS ONLY`.

### Stat band

Grid, `gap: 1px`, background `rgba(13,12,11,0.10)` (the gap color becomes the hairlines), outer border same, `radius: 20px`, `overflow: hidden`. Each cell `#f7f4ef`, `padding: 28px 24px`. Number in mono over a `10px/600/0.1em` uppercase label at `rgba(13,12,11,0.3)`.

Dark variant: gap and border `#2a2724`, cells `#0f0e0d`, number `#f0ebe3`, label `#6b6158`.

### Property card

`#fff`, border `rgba(13,12,11,0.06)`, `radius: 20px`, resting shadow, hover lift + large shadow. `16/10` photo with a status badge top-left. Body `padding: 18px`: address `15px/700`, city-state `12px` soft, then a three-up inset stat group (`gap: 1px` on `rgba(13,12,11,0.07)`, `radius: 10px`, cells `#f7f4ef`, `padding: 10px 12px`) showing Proj. Profit (green mono), Capital, Target Hold.

Dark variant: card `#181614`, border `#2a2724` → `#353129` on hover, inset cells `#201e1b`, badge is a blurred `rgba(10,9,8,0.7)` pill with a colored dot + uppercase label.

### Section label (About / How It Works)

Two-column row, `0.3fr 0.7fr`, separated by a `rgba(13,12,11,0.10)` top rule with `44px` padding above content. Left column: mono `11px/0.12em` red index (`01`), then `11px/600/0.14em` uppercase label at `rgba(13,12,11,0.42)`. Right column max-width `680px`.

---

## Screens

### 1. Home — `/` (cream)

Order matters. Company identity before deals.

1. **Hero.** Two columns, `1.05fr 0.95fr`, `gap: 56px`, padding `64px 24px 56px`. Left: accent pill → H1 → subhead (max-width `520px`) → CTA row. Right: 2×2 grid, `gap: 14px` — a full-width `16/10` photo card spanning both columns with an `Open · Needs Funding` badge, then two stat cards below (`79` Deals Closed on white; `$2.05M` Profit Realized on solid `#e8432d` with white text and `rgba(255,255,255,0.55)` label).

   **H1** (default): `We are an` / *`operator,`* / `not a fund.` — the italic word in Instrument Serif italic, `#e8432d`.

   Three alternates are built into the prototype and switchable: `Foreclosures, / underwritten / in public.` · `Real estate that / closes / in ninety days.` · `We buy the / foreclosure. You take / half the profit.`

   **Subhead:** *"Southern Specialty Properties acquires and renovates distressed homes across 17 states. 79 deals closed. Investors join one deal at a time, see every number, and split the profit 50/50 at sale. No fees. No pooled capital."*

   **CTAs:** `View Open Deals →` (black pill) and `How It Works` (white, hairline border).

2. **State ticker.** `#0d0c0b` band, `padding: 14px 0`. Fixed left label `Active across` in mono `9px/0.14em` at `rgba(255,255,255,0.25)` with a right divider. Then a masked marquee (`linear-gradient` mask, transparent → black at 4% → black at 96% → transparent) of all 17 state names, each a red `4px` dot + mono `10px/0.12em` uppercase at `rgba(255,255,255,0.5)`, separated by `rgba(255,255,255,0.07)` dividers. List is duplicated for a seamless 52s loop.

3. **Proof band.** Four-up stat band: `79` Deals Closed · `$2.05M` Profit Realized · `105%` Median Deal ROI · `99d` Avg. Hold. Below, split left/right: mono `Updated Aug 18, 2026` and the ROI definition + past-performance disclaimer.

4. **Who we are.** Two columns, `0.95fr 1.05fr`, `gap: 64px`. Left a `4/3` photo. Right: eyebrow `WHO WE ARE`, H2 `An operator, not / a` *`fund.`*, two paragraphs, then a hairline pill button `About the company →`.

5. **Featured deals.** `#ede9e1` band. Header row: eyebrow `LIVE PIPELINE`, H2 `Open deals`, and a `View All →` pill right-aligned. Three property cards.

6. **How it works.** Four-up numbered band: We source / We underwrite / You fund the gap / We split at sale. Each cell: mono red `01`, `19px/700` title, `14px/1.7` body.

7. **The math.** Full-bleed `#0f0e0d` card, `radius: 24px`, `padding: 56px 48px`. Left: eyebrow `THE MATH`, H2 `One deal, start / to` *`finish.`*, framing paragraph, mono footnote `Representative closed deal · Sold Mar 2026`. Right: a bordered ledger, eight rows, each `padding: 16px 24px` with a `#2a2724` divider — Purchase price (HUD) `$78,400`, Renovation budget `$43,150`, Closing/carry/selling `$14,600`, All-in cost `$136,150`, Sale price `$196,000`, Net profit `$59,850` (green), Investor cash in the deal `$34,000`, and finally **Investor share at closing (50%) `$29,925`** on a `rgba(232,67,45,0.10)` row in `#e8432d`.

8. **Development arm.** `#ede9e1` band, two columns. Left: eyebrow, H2 `We also build from the ground up.`, one paragraph framing it as capability not an offering, `See the projects →` pill. Right: three `3/4` photo tiles.

9. **Closing CTA.** Centered, max-width `820px`. H2 `See the numbers / before you` *`commit.`*, paragraph, `Request Access →` black pill, then the accreditation + past-performance line.

### 2. About — `/about` (cream) — priority new route

Hero: eyebrow `SOUTHERN SPECIALTY PROPERTIES`, H1 `We buy houses the / hard way and show / our` *`arithmetic.`* with a framing paragraph in the right column. Then a full-bleed `21/9` photo.

Then five numbered sections using the section-label pattern:

- **01 What we do** — operating company, not a fund or syndicator; own capital in every deal; 79 closed, 71 in pipeline, 17 states. Pull quote: *"Three months, not three years. The hold period is the product."*
- **02 How we source** — HUD mechanics: FHA foreclosure, owner-occupant priority window then investor window, sealed bids, why cash certainty beats price alone. 90% HUD, balance REO and trustee auctions.
- **03 How we underwrite** — three numbers before a bid (comp price, line-item scope, all-in cost); the max bid falls out of the arithmetic; 150 underwritten to produce 79 closings. Pull quote: *"We publish the seven deals that lost money. A track record without losses is a track record you have not seen all of."*
- **04 How we renovate** — fixed written scope, GC bench per market, draws against completed work; median 85 days, average 99.
- **05 How we finance** — SSP equity + institutional lender + deal-by-deal JV; Kiavi (acquisition/rehab), Groundfloor (construction); 40 of 79 were JV producing $1.01M split at sale; no fees of any kind.

**06 Leadership** — three cards, `1/1` photo over name / role / one line. *The prototype names one person as a placeholder inferred from repo ownership. Replace or remove before publish.*

**07 Where we operate** — six-column state grid, each cell mono `18px` code over `10px` uppercase name, plus mono `17 states · Updated Aug 18, 2026`.

**What we don't do** — full-bleed `#0f0e0d` card. Left: eyebrow + H2 `The list matters as much as the other one.` Right: six two-up cells — no long-term rentals for investors, no blind pools or fund, no wholesaling contracts to strangers, no projected or promised returns, no fees on JV capital, no public investor names.

Closing CTA: `Start with the` *`record.`* → Track Record + Request Access.

### 3. Track Record — `/track-record` (cream)

The diligence page. A lender will read this and nothing else, so it must stand alone.

Hero: eyebrow `VERIFIED CLOSED DEALS`, H1 `Every deal we've / closed.` *`Including`* `/ the losses.` Right column: *"Seventy-nine closed acquisitions across seventeen states, with purchase price, all-in cost, sale price, net profit, ROI, and days held on each one. Seven lost money. They are in the default view. Sort by lowest ROI and read them first."*

**Six-up stat band:** `79` Deals Closed · `$8.4M` Capital Deployed · `$2.05M` Profit Realized (green) · `105%` Median Deal ROI · `99d` Avg. Hold · `91%` Profitable Closings. Below: the full ROI definition, the median-vs-mean note, and the past-performance disclaimer; right-aligned mono `Updated Aug 18, 2026`.

**Sticky filter bar** at `top: 68px`, `z-40`, same blurred cream treatment as the nav, hairline top and bottom. Left: four pill selects on `rgba(13,12,11,0.06)` — state (All + 17), outcome (All / Profitable only / **Losses only**), source (All / HUD / Bank REO / Auction), structure (All / JV / Financed / Cash). Right: mono `Showing N deals`, a white sort select (Newest, Oldest, Highest ROI, Lowest ROI, Largest profit, Shortest hold), and a `Download CSV` hairline pill.

**Table:** white card, `radius: 20px`, `overflow-x: auto`, min-width `1180px`. Header row on `#ede9e1`, cells `9px/600/0.1em` uppercase. Columns and grid: `2.1fr 0.7fr 0.8fr 1fr 1fr 1fr 1fr 0.7fr 0.6fr 1fr` — Property (address `13px/600` over city-state `11px` soft), Source (mono uppercase), Structure (badge), Purchase, All-in, Sale, Net Profit, ROI, Held, Sold. All numerics mono, right-aligned. Rows hover to `#f7f4ef`.

Losses render profit **and** ROI in `#e8432d`. Structure badges: JV `rgba(59,130,246,0.10)`/`#2563eb`, Cash `rgba(245,158,11,0.12)`/`#b45309`, Financed `rgba(13,12,11,0.06)`/`rgba(13,12,11,0.5)`.

Footnote: *"Figures are net of closing, carry, and selling costs. Deal-level records are available to lenders and capital partners on request."*

**Mobile:** below `768px` the table becomes stacked cards. Reuse the existing `DealCard` from `TrackRecord.tsx`.

**Data:** live from `/api/closed-deals` (`closed_deals` table). Available columns cover everything: `purchasePrice`, `salePrice`, `dealProfit`, `investorRoi`, `annualizedRoi`, `daysHeld`, `acquisitionDate`, `closeDate`, `source`, `state`, `city`, `address`, `slug`. **The `structure` facet (JV / Financed / Cash) has no column** — derive it from `investorCapital > 0` → JV, else the existing Cash Deal logic, or add a column. Rows link to `/track-record/:slug` (`ClosedDealDetail.tsx`, already built).

**CSV:** header `address,city,state,source,structure,purchase,all_in,sale,net_profit,roi,days_held,sold_date`, filename `ssp-track-record-<ISO date>.csv`. Offer it before a lender asks — that is the point.

### 4. Deal marketplace — `/properties` (dark)

Hero on `#0f0e0d`: eyebrow `DEAL MARKETPLACE`, H1 `Live deals, / one partner` *`each.`* plus a framing paragraph.

**Pipeline band:** five-up dark stat band — `27` Leads · `3` Acquired · `10` In renovation · `23` Listed · `8` Under contract.

**Grid:** three-up dark property cards. Public view shows photo, address, city/state, source, status pill, and three metrics only: projected profit range, capital required, target hold.

**Gate block:** bordered panel — *"Full underwriting is gated."* / *"Comparable sales, the line-item rehab budget, contractor bids, and the exit model are available to verified accredited investors. Public pages describe the structure; the portal shows the deals."* with a red `Request Access →` button.

Footnote: accreditation + "projected figures are estimates, not guarantees" + past performance.

### 5. Deal detail — `/property/:slug` (dark)

Keep the existing dark treatment — it is the strongest thing on the site today. Layout: `← All deals` link, then a gallery card (340px hero + a row of 88px thumbs), then two columns `1.6fr 0.9fr`.

Left: H1 address, `city, state · SOURCE acquisition`, then labeled sections each introduced by a `10px/0.12em` uppercase label with a hairline rule running to the right edge — **Property** (six-up spec grid: Beds, Baths, Sq Ft, Built, Source, Target Hold), **Projected economics** (five-row ledger), then a two-up split of **Rehab scope** (red bullet list) and **Timeline** (label/value rows).

Right: sticky sidebar card at `top: 92px`. Status header tinted to the status color with a pulsing dot and a `Live` marker. Body: `Capital required` label over a `38px` mono figure, a two-up inset (Proj. Profit green / Target Hold), the line *"Profit splits 50/50 at closing. No management, acquisition, or asset management fees."*, a full-width red `Request Full Underwriting →` button, and the accreditation microcopy.

### 6. How It Works — `/how-it-works` (cream)

Hero: `You fund one deal. / We do the` *`work.`* `/ We split at sale.`

**Capital flow:** full-bleed `#0f0e0d` card containing a six-up band — 01 Deal identified, 02 Numbers shared, 03 JV executed, 04 Funds to escrow (*"Your capital goes to the closing attorney, not to us"*), 05 Renovation, 06 Sale & split.

**Comparison table:** four columns — blank / Syndication / Own rental / **SSP Deal Flow** (red header, cells tinted `rgba(232,67,45,0.05)` and `600` weight). Rows: Hold period `5–10 years` / `Indefinite` / `~3 months`; Your capital `Pooled, blind` / `100% yours` / `Deal-specific, named`; Fees `2/20 or similar` / `None` / `None`; Who does the work `Sponsor` / `You` / `SSP`; Visibility `Quarterly letter` / `Total` / `Live, per-deal`.

**FAQ:** eight accordion rows, `+`/`–` in mono red, answer max-width `660px`. Minimum check size (**"It varies by deal"** — no published floor, per client decision), how long capital is out, what happens if a deal loses money, who holds title, how the JV is documented, what if the house doesn't sell, how investors are kept informed, tax treatment (point to their CPA, do not advise).

### 7. Development — `/development` (cream)

Hero `Four townhouse / projects in the` *`Smokies.`* with the not-an-offering framing. Full-bleed `21/9` photo. Then a two-up card grid: Baskin Creek Townhomes (215 Circle Dr, Gatlinburg) *Delivered*; 812 Powder Mill *In construction*; Franklin Ridge at the Glades (811 Franklin) *In construction*; The Hollies *Planning*. Each card: `16/9` photo, name + status badge, mono address, one line.

Footnote: *"The development line is financed by SSP and its construction lenders. It is not open to joint-venture investment and nothing on this page is an offer of a security."*

**Do not put construction budget figures on this page.** Townhouse budgets (~$11M across three projects) and the $6.39M facility on 811 Franklin are directionally right but unverified — mark `TODO: verify before publish` if you add them.

### 8. Submit a Deal — `/submit-a-deal` (cream)

One screen. Eyebrow `AGENTS · WHOLESALERS · SELLERS`, H1 `Bring us a` *`property.`*, then: *"We buy distressed single-family homes in any condition, cash, in seventeen states. Occupied, fire-damaged, deferred maintenance, title issues — send it. We underwrite same day and answer within one business day."*

White card form, two-column grid: Property address (full width), County, Asking price, Condition (Light cosmetic / Full renovation / Major structural / Unknown), Occupancy (Vacant / Owner-occupied / Tenant-occupied), Your name, Phone or email, Notes and photo links (textarea, full width). Submit + *"We respond within one business day."*

Success state replaces the form: mono green `RECEIVED`, `We have the property.`, and *"Acquisitions will underwrite it and come back to you within one business day with a number or a pass. Either way, you get an answer."*

Posts via `server/services/resend.ts`.

### 9. Request Access — `/qualify` (cream)

Two columns, `0.85fr 1.15fr`. Left: accent pill, H1 `Request` *`access.`*, the value paragraph, then three hairline-separated lines — *No auto-approval. We read every request.* / *No obligation, and no deal access until we speak.* / *We never publish investor names.*

Right: white card form — Name, Email, Phone, Typical check size, Accreditation basis (full width; income >$200k individually / >$300k jointly / net worth >$1M excluding primary residence / Series 7, 65, or 82 / entity with >$5M / not sure), Timeline, How did you hear about us. Submit + *"We respond within one business day."* Then the full non-solicitation + past-performance block.

Success state: mono green `REQUEST RECEIVED`, `We'll be in touch tomorrow.`, the expectation-setting paragraph, and a `Read the track record while you wait →` pill.

Maps to the existing `leads` table. Note the schema's `isAccredited` is a boolean-as-text and `capitalRange` a string — the accreditation-basis dropdown is richer than the current boolean, so either widen the column or store the basis in a new field.

### 10. Contact — `/contact` (cream)

H1 `Talk to a` *`person.`* Three-up routing band: **Investors** (→ Request Access, black CTA), **Agents & sellers** (→ Submit a Deal), **Lenders & partners** (→ Track Record, *"Deal-level records, volume, and loss experience on request."*).

Below, two columns: **Office** — entity name, Georgia, `hello@sspdealflow.com` in mono, plus `TODO: confirm mailing address and phone before publish`. **Legal** — the full entity + non-solicitation + past-performance block.

---

## Interactions & behavior

- **Card hover:** `translateY(-4px)` + shadow `0 20px 48px rgba(0,0,0,0.10)`, `transition: all 300ms`. Dark cards shift border `#2a2724` → `#353129`.
- **Primary CTA hover:** `#0d0c0b` → `#e8432d`.
- **Nav link hover:** to `#0d0c0b` from muted.
- **Status dot:** 2s ease-in-out opacity pulse, `1 → 0.35 → 1`.
- **State ticker:** 52s linear infinite `translateX(0 → -50%)` over a duplicated list.
- **Filters:** client-side, instant, no debounce. Count updates live.
- **FAQ:** single-open accordion; clicking the open row closes it.
- **Forms:** replace in place with a success state, no navigation. Required fields on Name, Email, Accreditation basis (Qualify) and Address, Name, Contact (Submit).
- **Scroll:** every page transition resets to top.

### Accessibility

- Clickable card `div`s need `role="button"`, `tabIndex={0}`, and an `onKeyDown` handling Enter and Space with `preventDefault` — follow the existing `DealCard` pattern.
- Every image needs a descriptive `alt`.
- **Never rely on color alone for status** — every status dot is paired with its uppercase text label.
- Sticky filter bar sits below the sticky nav (`top: 68px`); keep the z-order `nav 50 > filters 40`.

### Responsive

Mobile-first; real investors open these links from a phone. Every page must work at **375px**.

Multi-column grids are authored as `repeat(auto-fit, minmax(min(<N>px, 100%), 1fr))` — the `min()` wrapper is what lets a track shrink below its floor instead of overflowing. In Tailwind, use the codebase's existing `grid-cols-1 md:grid-cols-2 lg:grid-cols-N` breakpoints instead; just verify the three places responsive breaks first:

1. Hero stat grid
2. Track Record table (→ cards under `md`)
3. Deal detail gallery

Form field wrappers need `min-width: 0` inside grid columns or long placeholders force overflow.

### `data-testid`

Every interactive and meaningful display element carries one, `{action}-{target}` / `{type}-{content}`. Already present throughout the prototype: `button-request-access`, `link-home`, `select-state`, `select-outcome`, `select-source`, `select-structure`, `select-sort`, `button-download-csv`, `input-address`, `button-submit-deal`, `select-accreditation`, `button-submit-qualify`, `button-commit`, `link-back-deals`, and others.

---

## State

Per-page local state only; no new global store.

| Page | State |
|---|---|
| Track Record | `state`, `outcome`, `source`, `structure`, `sort` — all client-side over the React Query result |
| How It Works | `openFaq: number \| null` |
| Qualify / Submit | `submitted: boolean` |
| Deal detail | none beyond the route param and gallery index |

Server state stays on React Query: `/api/closed-deals` for Track Record, `/api/properties` for the marketplace and detail.

---

## Content data

All numbers belong in a single typed `content.ts` so a refresh is one edit, not a grep. **Do not scatter numbers through JSX.**

```ts
export const TRACK_RECORD_AS_OF = "Aug 18, 2026";

export const STATS = {
  dealsClosed: 79,
  activeDeals: 71,
  propertiesUnderwritten: 150,
  states: 17,
  capitalDeployed: 8_400_000,   // "$8.4M"
  profitRealized: 2_050_000,    // "$2.05M"
  medianRoi: 1.05,              // "105%" — MEDIAN, never mean
  avgHoldDays: 99,
  medianHoldDays: 85,
  profitableDeals: 72,          // of 79 → 91%
  hudSourced: 71,               // of 79 → 90%
  jvDealsClosed: 40,
  jvNetProfit: 1_010_000,       // "$1.01M"
} as const;

export const INVESTOR_CAPITAL = {
  contributed: 7_070_000,
  returned: 2_250_000,
  deployed: 4_820_000,
} as const;

export const PIPELINE = [
  { label: "Leads", value: 27 },
  { label: "Acquired", value: 3 },
  { label: "In renovation", value: 10 },
  { label: "Listed", value: 23 },
  { label: "Under contract", value: 8 },
] as const;
```

### Rules for these numbers — non-negotiable

1. **Median ROI (105%), never the mean.** The mean is 135.7%, inflated by one outlier. See "Critical fix."
2. **Define ROI in visible microcopy wherever it appears.**
3. **Show the 7 unprofitable deals.** Never round 91% to "100% success rate," never hide losses from the filter. A skeptic sorting by worst outcome and finding that SSP publishes it is the most persuasive thing on this site.
4. **Do not publish gross sales volume or aggregate purchase totals** — those fields are inconsistent in the source data (net-of-payoff aliasing on some records) and will not tie out under scrutiny.
5. **Every stat needs an as-of date** in small mono type.
6. **Construction budgets stay off the site** until verified.

---

## Compliance

Build in, don't bolt on. Have securities counsel review before launch; add `TODO: counsel review` where offering language sits.

- **"Accredited investors only"** wherever an investment opportunity is described.
- **Gate specific deal economics** behind accreditation intake. Public pages describe the *structure*; the portal shows the *deals*.
- **Past-performance disclaimer near every track-record stat:** *"Past results are not indicative of future performance. Real estate investment involves risk, including loss of principal."*
- **Never state or imply a guaranteed, projected, or expected return** in marketing copy. Historical figures, clearly labeled as historical, only. (Per-deal projections inside the gated marketplace are labeled estimates, not guarantees.)
- **Footer legal block** on every page: entity, state of formation, disclaimer, privacy, terms.
- **Investor names never appear publicly** — portal only. Name institutional lenders (Kiavi, Groundfloor) as "financing relationships" only.

---

## Voice

Confident, premium, transparent, numbers-forward. Short declarative sentences. Reference sentence: *"Vetted off-market acquisitions across the country. 50/50 profit split at sale. No fees, no pooled capital."*

**Banned:** "passive income," "wealth building," "financial freedom," "let your money work for you," "opportunity of a lifetime," "guaranteed," "risk-free," rocket/fire/money-bag emoji, countdown timers, fake scarcity, stock photos of handshakes or skylines.

**Preferred:** the actual arithmetic. A worked example beats a paragraph of adjectives.

All copy in the prototype is final. Zero placeholder text — do not substitute lorem ipsum or rewrite headlines.

---

## Assets

**Photography is not included.** Every image in the prototype is a neutral placeholder block sized to its slot, labeled with what belongs there. Slots to fill:

| Page | Slot | Aspect |
|---|---|---|
| Home | Hero property photo | `16/10` |
| Home | Who-we-are renovation photo | `4/3` |
| Home | Featured deal photos ×3 | `16/10` |
| Home | Development tiles ×3 | `3/4` |
| About | Company hero | `21/9` |
| About | Leadership portraits ×3 | `1/1` |
| Development | Hero | `21/9` |
| Development | Project photos ×4 | `16/9` |
| Marketplace | Deal photos ×6 | `16/10` |
| Deal detail | Gallery hero + 5 thumbs | `340px` / `88px` |

Real photography exists in the repo at `uploads/photos/` and `attached_assets/generated_images/`, and live deals already carry `mainPhotoUrl` / `galleryPhotoUrls`. Wire those through; use placeholders only where no real photo exists.

**Fonts** are already vendored at `docs/fonts/` — DM Sans (Regular/Medium/SemiBold/Bold/Variable), DM Mono (Regular/Medium), Instrument Serif (Regular/Italic), Bebas Neue. Self-host or preconnect; do not add a fifth family.

**Logo:** `client/public/ssp-logo.png` exists, but the nav and footer wordmark is set in live Bebas Neue type, not an image.

---

## Open decisions

1. **Should `/properties` have a public teaser view?** It is currently behind `ProtectedRoute`, so an unauthenticated visitor is bounced to `/signup` and sees nothing. The design assumes a public teaser (city/state, status, headline economics) with full underwriting gated. This is the highest-conversion change on the list and needs a product decision, not a code decision.
2. **Leadership names.** The prototype's About page names one person, inferred from repo ownership rather than supplied. Confirm, replace, or cut the leadership section.
3. **Structure facet.** `closed_deals` has no JV/Financed/Cash column. Derive from `investorCapital`, or add one.
4. **Accreditation basis storage.** The `leads` table stores `isAccredited` as boolean-as-text; the form collects a six-option basis. Widen or add a field.
5. **Contact details.** Mailing address and phone are marked TODO.

---

## Files

- `SSP Deal Flow.dc.html` — the full ten-page design reference. Open it directly in a browser. Navigation switches pages in place; the internal switcher is a prototype device, not part of the spec.
- `github.md` — repo association and the screen → source-file map.
