# Agent rules — SSP Deal Flow

Save as `.cursorrules` (Cursor) or paste into `replit.md` (Replit). Applies to every task.

## What this is
A public investor site for **SSP Capital Fund I, LLC**: a Reg D 506(c) offering of **$10,000,000 in secured promissory notes, 12.0% annual coupon, 36-month term**, issued alongside the operating company Southern Specialty Properties, LLC. The spec is `docs/design/HANDOFF.md`. Desktop pixels: `docs/design/SSP Deal Flow.dc.html`. Mobile pixels: `docs/design/SSP Mobile Mockups.dc.html`. Open them in a browser; never copy their code — they run on an internal HTML runtime that does not exist in production.

## Numbers — absolute
- Every figure comes from `src/data/content.ts` (which you create from HANDOFF.md) or from the API. **Never hardcode a stat in JSX.**
- Raise is **$10,000,000**, annual coupon at full raise **$1.2M**. Old values (79 deals, 17 states, 105% ROI, $6M, $720k, 99-day hold) are wrong and must not appear.
- The deal-level return metric is **15.9% cash-on-cash per 93-day cycle**; the per-deal stat is **$24,902 median profit**. There is no "median ROI %" stat.
- Every modeled figure (~2.9× coverage, 15.9%, ≈60% annualized) keeps its modeled-estimate disclaimer directly beneath it.

## Compliance — absolute
1. Never write "guaranteed", "risk-free", "projected return", "expected return", "passive income", "wealth building". The 12% is a *fixed contractual coupon* on a debt instrument.
2. Never present operator economics as a noteholder return. The noteholder gets 12%.
3. Never remove the preliminary-overview / not-an-offer paragraph from any offering surface. Add `// TODO: counsel review` above it.
4. Never soften or shorten the eight risk factors or the loss record (7 of 80, 1.12% of capital, largest $30.1k). The seven losing deals stay in the default track-record view.
5. "Verified accredited investors only" (third-party verification, not a checkbox) wherever the offering is described.
6. The Fund carries **no leverage** ahead of or alongside the notes. Kiavi/Groundfloor are operating-company history, not Fund capital stack.
7. Development line sits **outside the Fund** and is not note collateral — the disclosure stays on `/development`.

## Copy
All headlines, paragraphs, labels, and disclaimers in the design files are final. Do not rewrite, shorten, or add. No lorem ipsum. No emoji, no countdowns, no fake scarcity, no stock handshake photos.

## Stack
React 18 + TypeScript + Vite + Tailwind. If the existing repo is used: wouter, shadcn/ui, lucide-react, React Query — use them, add nothing. **No new dependencies** (no framer-motion, no CSS-in-JS, no chart or icon libraries). Fonts: DM Sans, DM Mono, Instrument Serif (italic), Bebas Neue from Google Fonts — no fifth family.

## Design
- Tokens live in one place (`tailwind.config` theme extension or `index.css` variables). Every hex, radius, and shadow in HANDOFF.md → one token. No ad-hoc hex in components.
- DM Mono on **every number**. Instrument Serif italic on **exactly one accent phrase per headline**. Bebas Neue for the `[SSP DEAL FLOW]` wordmark only, all three spans same size, brackets in accent.
- Stat grids use the hairline-gap technique (wrapper bg = hairline color, `gap:1px`, cells painted) — not per-cell borders.
- Placeholder images stay neutral gradient blocks with a mono caption. Do not source stock photos.
- Mobile: 390px is the design width; 375px must also work. 44px minimum tap targets. Inputs 16px text. Nav becomes the dark drawer; track-record table becomes cards; filters become a bottom sheet; sticky bottom CTA on Home and Deal Detail.

## Process
- One route per task. Typecheck, click through at 1440 / 768 / 390, commit, then next.
- Additive first: new routes before edits to existing pages. Never rewrite a working page wholesale.
- Never change an API route, schema, or query key to fit the UI; derive in the client and leave `// TODO`.
- `data-testid` on every interactive element: `{action}-{target}`. Preserve existing ones.
- Accessibility: clickable cards get `role="button"`, `tabIndex={0}`, Enter/Space handler. Every image has alt. Status never by color alone.
- When unsure about a number, a term, a legal line, or a product decision: **stop and ask**. Do not guess.

## Definition of done
Matches both design references at 1440 and 390. Copy verbatim. No new dependency. Typecheck clean, no console errors. Existing routes unchanged.
