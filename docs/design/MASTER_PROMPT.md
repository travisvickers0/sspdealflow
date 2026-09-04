# Master prompt — Replit Agent / Cursor

Paste **Prompt 0** once at the start of the session. Then run the phase prompts in order, one at a time. Verify at 1440 / 768 / 390 and commit between phases.

Before pasting: put this folder in the repo at `docs/design/` and `RULES.md` at the repo root as `.cursorrules` (or in `replit.md`).

---

## Prompt 0 — Master prompt

```
You are implementing an approved, high-fidelity design for sspdealflow.com, the public
investor site for SSP Capital Fund I, LLC — a Reg D 506(c) offering of $10,000,000 in
secured promissory notes at a 12.0% annual coupon over 36 months, issued alongside the
operating company Southern Specialty Properties, LLC (HUD/REO foreclosure acquisition,
renovation, resale; 80 realized exits).

READ FIRST, IN THIS ORDER, BEFORE WRITING ANY CODE:
1. .cursorrules (or replit.md) — the guardrails. They are absolute.
2. docs/design/HANDOFF.md — the full spec: tokens, type scale, all 10 screens, mobile
   behavior, interactions, state, compliance, known gaps.
3. docs/design/SSP Deal Flow.dc.html — open in a browser. Desktop reference, 10 pages,
   all final copy. Use the in-page nav to move between pages.
4. docs/design/SSP Mobile Mockups.dc.html — open in a browser. Every page at 390px,
   full length. Mobile reference.
5. docs/design/SSP Mobile Spec.dc.html — mobile measurements and behavior notes
   (drawer, filter bottom sheet, sticky CTA, gallery).
6. docs/design/SSP_Capital_Fund_I_Investor_Overview_1.pdf — source of every number and
   term. Exception: the PDF says $6M; the raise is now $10M and the annual coupon at full
   raise is $1.2M. Follow the design files for those two values.

WHAT THE DESIGN FILES ARE:
HTML prototypes on an internal component runtime (<x-dc>, <sc-for>, <sc-if>, {{ }} holes,
inline styles). Read sc-for as .map(), sc-if as a conditional, the DCLogic class as one
stateful component. Do NOT copy their code or their inline styles — recreate the design
in this codebase with Tailwind. Do NOT port the seeded deal-data generator; production
data comes from the API.

STACK:
React 18 + TypeScript + Vite + Tailwind. If this repo already exists (travisvickers0/
sspdealflow): keep wouter, shadcn/ui, lucide-react, React Query, and the tokens already in
client/src/index.css; add nothing. If starting fresh: React Router, Tailwind, Google
Fonts (DM Sans, DM Mono, Instrument Serif italic, Bebas Neue). No other dependencies.

ROUTES (real URLs, scroll-to-top on change):
/  /fund  /track-record  /properties  /properties/:slug  /about  /development
/submit-a-deal  /qualify  /contact
Nav order: The Fund · Track Record · About · Development · Submit a Deal · Contact.
Nav CTA: "Request the Overview" → /qualify. Footer on every page with the legal block.

DESIGN SYSTEM (register once as tokens, then use only tokens):
Colors — paper #f7f4ef, band #ede9e1, ink #0d0c0b, panel #0f0e0d, panel-raised #181614,
panel-cell #201e1b, hairline-dark #2a2724, term-row #201e1c, accent #e8432d,
accent-hover #d63520, cream #f0ebe3, muted-dark #a89e91, dim-dark #6b6158,
gain #16a34a, gain-dark #22c55e, info #3b82f6, warn #f59e0b. Ink opacities on paper:
0.62 body, 0.42 captions, 0.30 micro-labels, 0.10 hairlines, 0.06 card borders.
Type — DM Sans for UI/body; DM Mono for EVERY number; Instrument Serif italic for exactly
one accent phrase per headline (accent red); Bebas Neue for the [SSP DEAL FLOW] wordmark
only. Full scale in HANDOFF.md.
Radius — 24 large panels, 20 cards/stat grids, 18 mobile cards, 12–14 buttons/inputs,
999 pills, 10 inner metric strips, 5 status badges.
Stat grids — hairline-gap technique: wrapper background = hairline color, gap 1px,
overflow hidden, cells painted paper (or panel on dark).
Motion — card hover translateY(-4px) + 0 20px 48px rgba(0,0,0,0.10); 2s opacity pulse on
live dots; 52s linear state-ticker marquee with gradient edge mask.

MOBILE (390 design width; 375 must work):
60px nav bar with 44×44 menu button → full-screen #0f0e0d drawer from the right (240ms).
Hero copy above imagery, full-width stacked 52px buttons, stat tiles 2-up, terms grid 2×3.
Track-record table → one card per deal; filters → "Filters · N" button opening a bottom
sheet. Deal detail → 240px swipeable gallery with "n / 24" counter, 2-up specs, sticky
bottom CTA. Sticky bottom CTA on Home after the hero scrolls out. Inputs 16px text.
Contact phone/email become tel:/mailto: buttons.

NON-NEGOTIABLE COMPLIANCE:
- Never write "guaranteed", "risk-free", "projected return", "expected return".
- 12% is a fixed contractual coupon on a debt instrument; operator economics (~2.9×
  coverage, 15.9% per cycle, ≈60% annualized) are modeled and are NOT a noteholder return
  — each keeps its disclaimer directly beneath it.
- The preliminary-overview / not-an-offer paragraph appears on every offering surface and
  is never removed. Mark it // TODO: counsel review.
- All eight risk factors ship verbatim. The seven losing deals (of 80) are in the default
  track-record view.
- "Verified accredited investors only" (third-party verification) wherever the offering
  is described. The Fund carries no leverage ahead of the notes. Development sits outside
  the Fund and is not note collateral.

DATA:
Create src/data/content.ts (or client/src/lib/content.ts) as the single typed source for
every static number: OFFERING, STATS, COVERAGE, PIPELINE, TERM_SHEET, COUPON_OPTIONS,
PROTECTIONS, RISKS, DILIGENCE, STATES, LEADERSHIP, PROJECTS, CONTACT. Values from
HANDOFF.md. Never hardcode a number in JSX. Track record and inventory come from the API
(/api/closed-deals, /api/properties) if the repo has them; otherwise a typed mock module
with a clear // TODO: replace with API.

COPY:
Every string in the design files is final and legally reviewed. Reproduce it verbatim.
No lorem ipsum, no rewriting, no new marketing lines.

PROCESS:
Work in the phases below, one at a time. After each phase: typecheck, run the app, check
1440 / 768 / 390 with no horizontal scroll, and report what you built plus every
disclaimer string you rendered. Do not start the next phase until told to.
If a number, term, or product decision is not in the spec, stop and ask — never guess.

Acknowledge you have read all six files by listing: (a) the token names you will
register, (b) the ten routes, (c) the three "Known gaps" from HANDOFF.md. Then wait.
```

---

## Phase prompts

### Phase 1 — Foundation
```
Phase 1: tokens, fonts, content.ts, Layout (nav + mobile drawer + footer), router with all
ten routes rendering placeholder headings. Nav order, CTA, wordmark, and footer legal block
per HANDOFF.md "Nav" and "Footer". Mobile drawer per the spec. No page content yet.
Report the token list and confirm the drawer locks body scroll.
```

### Phase 2 — The Fund (/fund)
```
Phase 2: build /fund exactly per HANDOFF.md §3 and the "The Fund" page in both design
references. Hero with the dark term-sheet panel (six rows, #201e1c row rules, no trailing
divider), coverage band with its modeled-estimate disclaimer, Why This Offering Exists,
The Engine dark panel with the four-cohort table, full term-sheet rows, three coupon
option cards (12.0% on accent), four protection layers, eight risk factors, process band,
diligence list, closing CTA with the full notices block. All static from content.ts.
Paste back every disclaimer string rendered.
```

### Phase 3 — Home (/)
```
Phase 3: build / per HANDOFF.md §2. Section order: hero → state ticker → Indicative Terms
(6 cells, 3-up desktop, 2×3 mobile) → The Realized Record (4 cells) → The Spread (dark
panel + 7-row math table ending on the 12.0% coupon accent row) → Who We Are → Current
Inventory (3 cards) → Development band → closing CTA. Ship the default H1 only ("Twelve
percent, secured by houses we own outright."). Mobile: sticky bottom CTA after the hero.
```

### Phase 4 — Track Record (/track-record)
```
Phase 4: build /track-record per HANDOFF.md §4. Six-stat band, sticky filter bar (top 68px)
with four pill selects + count + sort + Download CSV, 10-column table (min-width 1180px,
horizontal scroll). Losses in accent red, in the default view. Mobile: cards + "Filters · N"
bottom sheet. CSV built client-side from filtered rows, filename
ssp-track-record-<ISO date>.csv. Derive the JV/Financed/Cash structure facet in the
client if no column exists; leave // TODO.
```

### Phase 5 — Inventory + Deal Detail (/properties, /properties/:slug)
```
Phase 5: build the dark inventory page and deal detail per HANDOFF.md §5–6. Public card
shows only: photo, address, city · source, status pill (dot color by status), projected
profit range, capital required, target hold. Gated-underwriting panel with accent CTA.
Detail: gallery (340px hero + 88px thumbs desktop; 240px swipeable + counter mobile),
specs grid, projected-economics table, sticky sidebar CTA (desktop) / sticky bottom CTA
(mobile). Every projected figure carries the "not a return to noteholders" qualifier.
```

### Phase 6 — About + Development (/about, /development)
```
Phase 6: build /about (seven numbered sections, pull quotes, leadership cards, 15-state
grid, dark "What we don't do" panel) and /development (hero, 21:9 image, four project
cards with status badges, and the outside-the-Fund disclosure) per HANDOFF.md §7–8.
No construction budget figures on /development.
```

### Phase 7 — Forms + Contact (/submit-a-deal, /qualify, /contact)
```
Phase 7: build the three remaining routes per HANDOFF.md §9–11. Forms: client-side
required validation, in-place success state, no navigation. /qualify: accreditation basis
required, disclaimer inside the card. Wire submission to the existing email/lead endpoint
if present; otherwise a stubbed handler with // TODO: wire to CRM + third-party
accreditation verification. Contact: tel:/mailto: buttons on mobile.
```

### Phase 8 — QA pass
```
Phase 8: compare every route against both design references at 1440 and 390. List each
discrepancy in type size, weight, tracking, spacing, color, radius, or copy as a table.
Fix only what I approve. Then grep the codebase for: guaranteed, risk-free, projected
return, expected return, 105%, 79 deals, 17 states, $6M, $720k, 99 days — all must return
zero hits. Run typecheck and report.
```

---

## Correction prompts

**Drift:** `Stop. Revert changes outside the files this phase named. Re-read .cursorrules and redo the phase touching only those files.`

**New dependency:** `No new dependencies. Solve with React, Tailwind, and what is already in the repo, or tell me why that is impossible.`

**Rewrote copy:** `The copy is final. Restore it verbatim from the design reference. Do not edit any user-facing string.`

**Invented a value:** `You introduced a color or number not in the tokens or content.ts. Replace it with the existing token/field, or list it and ask.`

**Compliance slip:** `You rendered a return-implying phrase or removed a disclaimer. Restore the disclaimer verbatim and rephrase per .cursorrules rule 1–3. Show me the diff.`
