# Home market section — handoff

One new section for the sspdealflow.com home page, built from the September 7, 2026 foreclosure research report.

| File | What it is |
|---|---|
| `SPEC.md` | The spec. Data, verbatim copy, tokens, desktop/tablet/mobile layout, compliance, acceptance checks. Source of truth for everything except pixels. |
| `PROMPT.md` | Copy-paste prompts for Replit Agent or Cursor, plus correction prompts. |
| `SSP Deal Flow.dc.html` | Desktop design reference. Open in a browser; the section is on Home between Who We Are and Current Inventory. Not production code. |
| `SSP Mobile Mockups.dc.html` | Mobile reference at 390px. Same section, same position, in the Home column. |
| `support.js` | Runtime for the two reference files. Keep beside them. |

## How to use

1. Copy this folder into the repo at `docs/design/market-section/`.
2. Run Prompt 1 from `PROMPT.md`.
3. Typecheck, click through at 375 / 768 / 1024 / 1440, walk `SPEC.md` §9, commit.

## Two things needing a client answer

**The CTA target.** "Read the full research report →" has no destination yet. Either a new `/research` route holds the report, or it is gated behind Request Access. Until one is chosen the section ships without the CTA — Prompt 1 handles that.

**Report status.** The research is a working, unaudited document. Every figure is third-party (ATTOM, Auction.com, ICE) and attributed at point of use. Securities counsel should see this section with the rest of the offering surfaces before publish; the disclosure footnote and the ICE counterweight sentence are what keep it market commentary rather than a growth claim.
