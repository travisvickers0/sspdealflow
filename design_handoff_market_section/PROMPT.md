# Agent prompt — Home market section

Paste into Replit Agent or Cursor. `SPEC.md` and the two `.dc.html` reference files must be in the repo (suggested: `docs/design/market-section/`) before running.

---

## Prompt 1 — build the section

```
Add one new section to the home page of this repo: the "Early in the cycle" market
section. Read docs/design/market-section/SPEC.md first and follow it exactly.

Scope — do not exceed it:
- Create client/src/components/home/MarketSection.tsx.
- Mount it in client/src/pages/Home.tsx between the Who We Are section and the
  Current Inventory section, replacing the reserved dashed placeholder slot if one
  is still present.
- Touch no other file. Do not modify the hero, terms grid, track record, spread,
  inventory, or development sections. Do not touch routing.

Rules:
- All copy and all numbers come from SPEC.md verbatim. Do not rewrite a sentence,
  round a figure, recompute a percentage, or add a number that is not in the spec.
- Data lives in three module-level consts in MarketSection.tsx exactly as the spec
  defines them. No API call, no CMS, no new dependency.
- Use only design tokens already present in client/src/index.css and the existing
  Tailwind config. Add no new tokens, colors, fonts, or utilities. Match the
  existing sections' idiom for the hairline-through-1px-gap grid, the mono numerals,
  and the Instrument Serif italic accent word.
- The stat trio must be grid-template-columns: repeat(3, minmax(0,1fr)) on desktop
  and 2 columns with the third cell spanning both on mobile. Do not use auto-fit
  there — it paints an empty cell at intermediate widths.
- Bar widths are normalized: width% = pct / 47 * 100. Only the first row (FHA
  auction volume, +47%) uses the accent color.
- The disclosure footnote and the ICE counterweight sentence are required. Do not
  shorten, move, or omit either.
- The "Read the full research report →" CTA: if no /research route exists in
  client/src/App.tsx, render the section WITHOUT the CTA rather than linking to a
  nonexistent route. Do not create the route.
- Fully responsive with no fixed widths. Verify 375px, 768px, 1024px, and 1440px.

When done: typecheck, then report the acceptance-check list from SPEC.md §9 with a
pass/fail for each. Do not commit.
```

## Prompt 2 — only if the client approves the research route

```
Create a /research route that hosts the full September 7, 2026 foreclosure research
report. Register it in client/src/App.tsx and add it to the footer "Invest" column
in client/src/components/Layout.tsx. Then enable the CTA in
client/src/components/home/MarketSection.tsx to link to /research.

Do not draft report content yourself — the page body will be supplied. Scaffold the
route with the shared page shell, the page heading, and the same disclosure footnote
used in the market section, and leave the body as a clearly marked empty container.
```

---

## Correction prompts

Use these verbatim if the agent drifts.

**Rewrote the copy:**
```
You changed the wording. Every sentence in this section is client-approved research
copy attributed to third-party publications. Revert to the exact text in
docs/design/market-section/SPEC.md §2, character for character.
```

**Invented or adjusted numbers:**
```
One or more figures do not match SPEC.md §1. These are third-party published
statistics from ATTOM, Auction.com and ICE and are legally attributed. Restore the
exact values from the spec and remove any figure the spec does not contain.
```

**Added new colors or tokens:**
```
You introduced styling not in the design system. Remove it. Use only tokens already
in client/src/index.css. The section's full palette is listed in SPEC.md §3.
```

**Empty cell in the stat grid:**
```
The stat grid is using auto-fit and painting an empty cell at intermediate widths.
Change it to repeat(3, minmax(0,1fr)) on desktop and 2 columns with the third cell
spanning both below 640px, per SPEC.md §4 and §6.
```

**Dropped the disclosure or the counterweight:**
```
Restore the disclosure footnote adjacent to the data and the ICE counterweight
sentence in body paragraph 2. Both are compliance requirements per SPEC.md §8, not
editorial choices.
```

**Touched other sections:**
```
You modified files outside the scope. Revert everything except
client/src/components/home/MarketSection.tsx and the single mount point in
client/src/pages/Home.tsx.
```

**Added a chart library:**
```
Remove the dependency. The bars are div elements with a percentage width, per
SPEC.md §4. No charting library.
```
