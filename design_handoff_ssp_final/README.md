# SSP Deal Flow — full handoff (desktop + mobile)

Everything needed to implement sspdealflow.com as a $10M secured-note investor site, in Replit Agent, Cursor, or Claude Code.

## Contents

| File | Purpose |
|---|---|
| `MASTER_PROMPT.md` | **Start here.** One master prompt to paste into Replit/Cursor, plus short follow-up prompts per phase. |
| `RULES.md` | Guardrails. Save as `.cursorrules` (Cursor) or paste into `replit.md` (Replit) so the agent re-reads it every task. |
| `HANDOFF.md` | The spec: tokens, type scale, every screen, interactions, state, compliance, known gaps. |
| `SSP Deal Flow.dc.html` | Desktop design reference — 10 pages, all copy. Open in a browser. |
| `SSP Mobile Mockups.dc.html` | Mobile design reference — 10 pages at 390px, full length. |
| `SSP Mobile Spec.dc.html` | Mobile spec — device-framed screens with measurements and behavior notes. |
| `SSP_Capital_Fund_I_Investor_Overview_1.pdf` | Source document for all numbers and terms. |
| `support.js`, `ios-frame.jsx` | Runtime for the HTML references. Not product code. |

## How to use

1. Create a new Replit (React + Vite) or open the existing `travisvickers0/sspdealflow` repo in Cursor.
2. Copy this whole folder into the repo at `docs/design/`.
3. Copy `RULES.md` to the repo root as `.cursorrules` (or paste into `replit.md`).
4. Paste the master prompt from `MASTER_PROMPT.md`. Then run the phase prompts one at a time, verifying at 1440 / 768 / 390 between each.

## Before launch
Securities counsel reviews every offering surface. Photography is placeholders throughout. Three data conflicts are listed under "Known gaps" in `HANDOFF.md` — resolve them with the client before publishing numbers.
