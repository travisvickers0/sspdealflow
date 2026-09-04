# HANDOFF.md — SSP Deal Flow investor site (desktop + mobile)

Revision 3 · September 3, 2026 · $10,000,000 secured note offering. This document supersedes every earlier handoff (the $6M "Revision 2" bundle is obsolete — its numbers are wrong).

## Overview
A public-facing investor site for **SSP Capital Fund I, LLC**, a Reg D Rule 506(c) offering of
**$10,000,000 in secured promissory notes at a 12.0% annual coupon over a 36-month term**, issued
alongside the operating company Southern Specialty Properties, LLC (national HUD/REO foreclosure
acquisition, renovation, and resale).

The site has one job: give a verified accredited investor enough verifiable operating history to
request the full investor overview. Every page funnels to **Request the Overview**.

## About the design files
The three design files in this bundle are **design references created in HTML** — prototypes showing intended
look and behavior. They are **not production code to copy directly**. The task is to **recreate these
designs in a React + Vite + Tailwind app**, using that project's conventions.

Notes specific to the source files:
- They are built on an internal HTML component runtime (`<x-dc>`, `<sc-for>`, `<sc-if>`,
  `{{ value }}` holes, a `DCLogic` class). Read these as: `sc-for` = `.map()`,
  `sc-if` = conditional render, `DCLogic` = one stateful container component.
- **All styling is inline** in the source because of that runtime. In the target app, convert to
  Tailwind utilities and register the custom values in `tailwind.config.js` (tokens below).
- Deal data in the prototype is **procedurally generated** from a seeded RNG to produce a plausible
  80-deal tape. In production this comes from a real API/database. Do not port the generator.

## Fidelity
**High-fidelity.** Final colors, typography, spacing, copy, and interactions. Recreate pixel-accurately.
Copy is legally reviewed securities-marketing language — **do not rewrite, shorten, or "improve" any
disclosure text.** Treat every disclaimer paragraph as fixed content.

## Target stack
React + Vite + Tailwind. Suggested shape:

```
src/
  App.jsx                    // router
  routes/
    Home.jsx  Fund.jsx  TrackRecord.jsx  Inventory.jsx  PropertyDetail.jsx
    About.jsx  Development.jsx  SubmitDeal.jsx  RequestOverview.jsx  Contact.jsx
  components/
    Nav.jsx  MobileDrawer.jsx  Footer.jsx  StickyCta.jsx
    StatGrid.jsx  TermSheet.jsx  DealCard.jsx  DealRow.jsx  FilterSheet.jsx
    Eyebrow.jsx  SectionHeading.jsx  Disclaimer.jsx
  data/deals.js              // replace with API client
```

The prototype is a single component with a `page` state string. In production use React Router with
real URLs: `/`, `/fund`, `/track-record`, `/inventory`, `/inventory/:slug`, `/about`,
`/development`, `/submit`, `/request-overview`, `/contact`.

---

## Design tokens

### Color
| Token | Hex | Use |
|---|---|---|
| paper | `#f7f4ef` | page background, stat cells |
| band | `#ede9e1` | alternating section band, table headers |
| ink | `#0d0c0b` | body text, primary buttons |
| panel | `#0f0e0d` | dark panels, footer, inventory/detail pages |
| panel-raised | `#181614` | cards on dark |
| panel-cell | `#201e1b` | metric cells on dark |
| hairline-dark | `#2a2724` | borders on dark |
| hairline-darker | `#201e1c` | term sheet row dividers |
| accent | `#e8432d` | brand accent, eyebrows, italic emphasis |
| accent-hover | `#d63520` | link hover |
| cream | `#f0ebe3` | headings on dark |
| muted-dark | `#a89e91` | body text on dark |
| dim-dark | `#6b6158` | labels on dark |
| gain | `#16a34a` | profit (light bg) |
| gain-dark | `#22c55e` | profit (dark bg) |
| info | `#3b82f6` | COMMITTED / FUNDED status |
| warn | `#f59e0b` | SOLD status |

Text opacities on paper: `rgba(13,12,11,0.62)` body · `0.42` captions/disclaimers ·
`0.35`–`0.30` micro-labels · `0.10` hairline borders · `0.06` card borders.

### Typography
Google Fonts: `DM Sans` (400/500/600/700), `DM Mono` (400/500), `Instrument Serif` (regular + italic), `Bebas Neue`.

- **DM Sans** — everything by default.
- **DM Mono** — every number, stat, code-like label, and timestamp. Non-negotiable: the numeric
  voice of the brand.
- **Instrument Serif italic** — the last 1–3 words of a headline, often in accent red. One per heading.
- **Bebas Neue** — the `[SSP DEAL FLOW]` wordmark only, `letter-spacing: 0.08em`, brackets in accent.

| Role | Desktop | Mobile |
|---|---|---|
| H1 | `clamp(44px,5vw,76px)` / 0.88–0.94 / -0.03em / 700 | 34 / 0.95 / -0.03em |
| H2 | `clamp(28px,4vw,50px)` / 1.0–1.05 / -0.025em / 700 | 26 / 1.05 |
| Body | 16 / 1.75 | 15 / 1.7 |
| Small / caption | 12–14 / 1.7 | 11–13 / 1.65–1.7 |
| Eyebrow | 11 / 600 / 0.14em / uppercase / accent | 10 |
| Stat (mono) | `clamp(24px,3.2vw,46px)` / 1 / -0.02em / 500 | 22–28 |
| Micro-label | 9–10 / 600 / 0.1em / uppercase | 8–9 |

All body copy carries `text-wrap: pretty`.

### Spacing, radius, shadow
- Page gutter: 24px desktop / 20px mobile. Max content width **1360px** (prose sections 820–1160px).
- Section rhythm: 72–96px desktop / 44px mobile. Dark panel inner padding 56px 48px / 26px 22px.
- Radius: 24px large panels · 20px cards and stat grids · 18px mobile cards · 12–14px buttons and
  inputs · 999px pills · 5px status badges · 10px inner metric strips.
- Shadow: cards `0 2px 8px rgba(0,0,0,0.04)` (hover `0 20px 48px rgba(0,0,0,0.10)` with
  `translateY(-4px)`); hero tile `0 2px 12px rgba(0,0,0,0.05)`.
- **Hairline grid technique** (used everywhere for stat grids): a wrapper with
  `background: rgba(13,12,11,0.10)` (or `#2a2724` on dark), `gap: 1px`, `overflow: hidden`,
  and each cell painted `#f7f4ef` (or `#0f0e0d`). The 1px gap becomes the divider. Reproduce this
  rather than per-cell borders — it is why the grids read as one machined block.

### Animation
- `ssp-pulse` — 2s ease-in-out infinite, opacity 1 → 0.35, on the 6px live dot in status pills.
- `tape-scroll-h` — 52s linear infinite, `translateX(0)` → `-50%`, on the duplicated state ticker;
  edges masked with a horizontal transparent→black→transparent gradient mask.
- Card hover — `translateY(-4px)` + deeper shadow.

---

## Screens

Global chrome on every page: sticky nav (68px desktop / 60px mobile) and the dark footer.

### 1. Nav
Desktop: 68px, `rgba(247,244,239,0.92)` + `backdrop-filter: blur(14px)`, 1px bottom hairline.
Wordmark left (22px Bebas), 7 text links center (13px/600, current page in accent), dark
"Request the Overview" button right (13px/600, 11px 20px, radius 12px).
Nav order: The Fund · Track Record · About · Development · Submit a Deal · Contact.

Mobile: 60px bar, wordmark + 44×44 two-line menu button. Links move into a full-screen
`#0f0e0d` drawer sliding in from the right (240ms ease-out): 56px rows, 22px/700 labels, mono
index numbers in `#6b6158`, current page in accent, accent CTA at the bottom, body scroll locked.

### 2. Home
Order: hero → state ticker → Indicative Terms (6 cells) → The Realized Record (4 cells) →
The Spread (dark panel + 7-row math table) → Who We Are (photo + prose) → Current Inventory
(3 cards) → Development band (optional, toggleable) → closing CTA.

Hero: live pill "$10M Note Offering · SSP Capital Fund I"; H1 with Instrument Serif italic accent
on the final word; 16/1.75 lede (max 520px); two buttons; right column is a 16:10 photo spanning
two columns above an accent `12.0%` tile and a white `$10M` tile.

Terms grid must be **3-up on desktop** (`repeat(auto-fit, minmax(min(360px,100%),1fr))`) so six
cells fill two rows with no empty cell. Deal card metric strips are a **fixed 3-column track**.

Mobile: hero copy before imagery, buttons full-width stacked, stat tiles 2-up, terms grid 2×3,
sticky bottom CTA bar appears after the hero scrolls out.

### 3. The Fund
Hero: eyebrow pill "Reg D 506(c) · In Documentation", entity line, H1 "Ten million dollars, at
twelve percent, for thirty-six *months.*", lede, two buttons. Right column is the **term sheet
panel**: `#0f0e0d`, radius 24, padding 34/36/32, a header row ("Indicative Terms" + mono
"Reg D 506(c)"), then one row per term — label left (10px/600/0.1em/uppercase/`#6b6158`), value
right (DM Mono `clamp(18px,1.6vw,22px)`/500/`#f0ebe3`, `white-space: nowrap`), 22px vertical
padding, `border-top: 1px solid #201e1c` on each row (no trailing divider).

Terms: Target Raise `$10,000,000` · Coupon, Per Annum `12.0%` · Term `36 mo` ·
Minimum `$50,000` · Security `First position` · Leverage Ahead Of Notes `None`.

Then: coverage stats (~2.9× coverage, $1.2M annual coupon at full raise, 15.9% CoC/cycle,
3.9× turns) → "Why This Offering Exists" → The Engine (dark panel + cohort table) → full term
sheet rows → coupon options → protections → risks → process → diligence → CTA.

### 4. Track Record
Six header stats (80 exits · $8.49M deployed · $2.05M profit · $24,902 median profit ·
86d median hold · 91% profitable). Sticky filter bar below the nav (`top: 68px`) with four pill
selects (state, outcome, source, structure), a result count, a sort select, and Download CSV.
Table: 10 columns, `min-width: 1180px`, horizontal scroll, `#ede9e1` header, row hover `#f7f4ef`.
Losses render in accent red; **the seven losing deals are in the default view and must never be
filtered out by default.**

Mobile: table → one card per deal (address + city/source, outcome badge, 3-metric strip of
profit / ROI / held, then a mono row for purchase / all-in / sale). Filters collapse into a
"Filters · N" button opening a bottom sheet; sort stays its own control.

### 5. Current Inventory
Dark page (`#0f0e0d` ground). Pipeline stat strip, then deal cards: 16:10 photo with a glass
status pill (dot color by status: OPEN `#22c55e`, COMMITTED/FUNDED `#3b82f6`, SOLD `#f59e0b`),
address, city · source, and a 3-cell metric strip. Gated-underwriting panel with accent CTA.

### 6. Property detail
Dark. Back link, 340px hero photo with an 88px thumbnail strip, address H1, specs grid (beds,
baths, sq ft, year, source, status), projected-economics table, and a request-access CTA.
Mobile: 240px swipeable gallery with an "n / 24" counter, specs 2-up, sticky bottom CTA.

### 7. About
Seven numbered sections (01–07), each a two-column split: mono number + uppercase label left,
heading + prose right, some with an Instrument Serif italic pull quote behind a 2px accent left
rule. Then leadership cards (1:1 photo, name, mono role, bio), the 15-state grid, and a dark
"What we don't do" panel with a 2-column list.
Mobile: number/label above heading; leadership cards become horizontal with a 96px photo;
state grid 3-up.

### 8. Development
Eyebrow, H1, lede, 21:9 hero image, four project cards (16:9 photo, name, status badge,
location · unit count). **Must keep the disclosure that this line sits outside the Fund and is
not part of the note collateral.**

### 9. Submit a Deal
Agent/wholesaler intake: property address, asking price, condition, beds/baths, notes, name,
email, phone. Success state replaces the form card in place.

### 10. Request the Overview (qualification)
Two-column grid form: name, email, phone, typical check size, accreditation basis (6 options),
timeline, referral source. Accreditation basis is **required**. Disclaimer paragraph inside the
card below the submit row. Success card: mono "Request received" in green, "We'll be in touch
tomorrow.", and a link to the track record.
Mobile: one field per row; inputs 16px text (prevents iOS zoom-on-focus), 15px padding.

### 11. Contact
Three audience cards (Investors / Agents & sellers / Lenders & partners) in a hairline grid, each
with its own CTA. Office block: Southern Specialty Properties, LLC · Dacula, Georgia ·
dustin@sspiproperties.com · (770) 480-8675 · 3611 Braselton Hwy, Ste 203, Dacula, GA 30019.
Legal block full text.
Mobile: cards stack; phone becomes a `tel:` button and email a `mailto:` button.

---

## Interactions & behavior
- **Navigation** — prototype uses a `page` state string and `window.scrollTo(0,0)` on change.
  Replace with React Router; preserve scroll-to-top on route change.
- **Property detail** — opened by clicking a deal card; prototype stores a slug in state. Use
  `/inventory/:slug`.
- **Track record filters** — four independent filters plus sort, applied client-side over the full
  set, with a live result count. Sort options include newest, highest/lowest ROI, highest profit,
  longest/shortest hold. Server-side filtering is fine in production; keep the URL shareable.
- **CSV download** — builds a CSV string from the filtered rows and triggers a Blob download.
- **FAQ accordions** — single-open pattern (one `open` index), `+` / `–` glyph in accent.
- **Forms** — client-side required-field validation only; on submit, swap the card for the success
  state. No backend in the prototype. Wire to your CRM/email and add server validation, spam
  protection, and (for 506(c)) a real third-party accreditation verification step.
- **Responsive** — every grid is `repeat(auto-fit, minmax(min(Npx,100%),1fr))`, so collapse is
  automatic. Two places need explicit handling: the track-record table (becomes cards) and the nav
  (becomes a drawer).
- **Hover** — cards lift 4px; nav links and footer links shift to accent.

## State
| State | Type | Purpose |
|---|---|---|
| `page` | string | current route → replace with router |
| `deal` | slug \| null | selected property |
| `trState`, `trOutcome`, `trSource`, `trStructure` | string | table filters, default "All" |
| `trSort` | string | default "newest" |
| `faq` | number \| null | open accordion |
| `sent` | "qualify" \| "submit" \| null | form success state |

Tweakable props in the prototype: `heroHeadline` (`outright` / `spread` / `coverage` — three
alternate home H1s) and `showDevBand` (boolean, hides the home Development band).

## Assets
No image assets exist yet. Every photo is a placeholder: a `135deg` linear gradient
(`#e6e0d6` → `#d5cec1` on light, `#242019` → `#1a1714` on dark) with a centered mono
uppercase caption naming what belongs there. **Real photography is required before launch** —
property before/after, renovation, and development elevations. Keep the stated aspect ratios
(16:10 cards, 4:3 and 21:9 heroes, 1:1 leadership, 16:9 development).

Icons: none. The only glyphs are the wordmark brackets, arrows typed as `→` / `←`, and `+` / `–`
in accordions.

## Compliance requirements — do not treat as copy suggestions
1. Every page carries the 506(c) / past-performance disclaimer. Keep all disclaimer text verbatim.
2. Nothing on the site is an offer to sell; any offering is made solely via the PPM. This sentence
   appears on Home, The Fund, Request the Overview, Contact, and the footer.
3. The seven losing deals stay in the default track-record view.
4. Deal-level operator economics are **not** a return to noteholders — that qualifier accompanies
   every projected figure.
5. Access to underwriting and the investor overview is gated behind accreditation verification.

## Files in this bundle
| File | What it is |
|---|---|
| `SSP Deal Flow.dc.html` | **Desktop** site, all 10 pages, complete copy and data model. Internal page switcher; click through it. Source of truth for copy and desktop pixels. |
| `SSP Mobile Spec.dc.html` | **Mobile spec**: 11 screens in device frames + mobile tokens, type scale, and interaction notes (drawer, bottom sheet, sticky CTA). |
| `SSP Mobile Mockups.dc.html` | **Mobile mockups**: all 10 pages rendered full-length at 390px, no frame, no clipping. Source of truth for mobile pixels and section order. |
| `ios-frame.jsx`, `support.js` | Runtime for the design files — keep beside them, not part of the product |
| `SSP_Capital_Fund_I_Investor_Overview_1.pdf` | September 2026 investor overview. Authoritative for every number and term. Note: PDF states a $6M raise; the client has since raised it to **$10M** — follow the design files for raise size and annual coupon ($1.2M), the PDF for everything else. |

Open either HTML file directly in a browser to interact with it.

## Known gaps to resolve with the client
- Home says "$2.05M of net profit"; The Fund's Engine section says "$2.37M of zero-carry profit."
  Different measures — confirm both labels before launch.
- Home hero claims 80 deals in the pipeline; the inventory data set has 6. Wire to real data.
- Coverage figures (~2.9×) were modeled at the earlier $6M raise; the raise is now $10M and the
  annual coupon was updated to $1.2M. Have the client re-run coverage at $10M.
