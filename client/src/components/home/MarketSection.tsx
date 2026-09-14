import { Accent } from "@/components/ssp";

const MARKET_STATS = [
  { v: "+43%", label: "Active inventory", sub: "YoY · ICE, July" },
  { v: "27.5%", label: "REO discount", sub: "to comps · ICE, June" },
  { v: "227,548", label: "H1 2026 filings", sub: "+21% · ATTOM" },
];

// order matters: descending. First row is the accent-colored row.
const MARKET_BARS = [
  { label: "FHA auction volume", pct: 47 },
  { label: "Active inventory", pct: 43 },
  { label: "H1 repossessions", pct: 33 },
  { label: "REOs, July", pct: 23 },
  { label: "Completed auctions", pct: 23 },
  { label: "Filings, July", pct: 10 },
  { label: "Starts, July", pct: 10 },
];
// bar width = pct / 47 * 100 (max value normalizes to full track)

const MARKET_STATES = [
  { abbr: "GA", v: "+52%" },
  { abbr: "NC", v: "+47%" },
  { abbr: "FL", v: "+33%" },
  { abbr: "TN", v: "+24%" },
  { abbr: "AL", v: "+21%" },
  { abbr: "TX", v: "+20%" },
];

const FOOTNOTE_FULL =
  "Separate datasets, populations and periods (July 2026, Q2 2026, H1 2026). Read as direction, not one additive total. Sourcing signals, not investment approvals; a growing market still requires competitive buying discipline. Research as of September 7, 2026.";

const FOOTNOTE_MOBILE =
  "Separate datasets, populations and periods (July 2026, Q2 2026, H1 2026). Read as direction, not one additive total. Sourcing signals, not investment approvals. Research as of September 7, 2026.";

const RESEARCH_REPORT_HREF = "/research/Capital_for_a_growing_distressed_housing_opportunity.pdf";

export function MarketSection() {
  return (
    <section className="px-5 py-11 lg:px-6 lg:py-20" data-testid="section-market">
      <div className="ssp-container">
        <div className="rounded-[var(--radius-card)] border border-ink-cardline bg-white px-5 py-7 shadow-[var(--shadow-hero)] md:px-7 md:py-10 lg:rounded-[var(--radius-panel)] lg:px-12 lg:py-14">
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent sm:mb-3.5">
                The Market · Early in the cycle
              </p>
              <h2 className="mb-4 text-[26px] font-bold leading-[1.05] tracking-[-0.025em] text-ink sm:mb-5 lg:text-[clamp(32px,3.4vw,44px)] lg:leading-[1.02]">
                Every national foreclosure indicator is up on the <Accent>year.</Accent>
              </h2>
              <div className="mb-5 space-y-4 text-[15px] leading-[1.7] text-ink-body text-pretty sm:mb-7 sm:leading-[1.75]">
                <p>
                  More properties reaching foreclosure and bank ownership means more acquisitions worth evaluating. The
                  advantage is selectivity: capital follows qualified opportunities, not a requirement to keep buying.
                </p>
                <p>
                  The counterweight matters too. ICE reports serious delinquencies fell for a fifth month in July, so
                  existing inventory is expanding while fresh distress eases. A 27.5% REO discount to comparable sales is
                  an entry price, not a renovation margin.
                </p>
              </div>
              <div className="ssp-grid-light mb-6 grid-cols-2 rounded-2xl sm:mb-6 sm:grid-cols-3">
                {MARKET_STATS.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`bg-paper px-3.5 py-[18px] ${index === 2 ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <div className="mb-2 font-mono text-2xl font-medium leading-none tracking-[-0.02em] text-ink sm:mb-2 sm:text-[clamp(22px,2vw,28px)]">
                      {stat.v}
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-micro">{stat.label}</div>
                    <div className="mt-1 text-[11px] text-ink-caption">{stat.sub}</div>
                  </div>
                ))}
              </div>
              <a
                href={RESEARCH_REPORT_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-research"
                className="hidden text-[13px] font-semibold text-ink no-underline sm:inline-flex"
              >
                Read the full research report →
              </a>
            </div>

            <div>
              <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-3 sm:mb-[18px]">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">
                  Year-over-year change · seven measures
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption sm:inline">
                  ATTOM · Auction.com · ICE
                </span>
              </div>

              <div className="flex flex-col gap-3 sm:gap-2.5">
                {MARKET_BARS.map((bar, index) => {
                  const accent = index === 0;
                  const widthPct = (bar.pct / 47) * 100;
                  const valueClass = accent ? "text-brand-accent" : "text-ink";
                  const fillClass = accent ? "bg-brand-accent" : "bg-ink";
                  return (
                    <div key={bar.label}>
                      <div className="mb-1.5 flex items-baseline justify-between gap-2 lg:hidden">
                        <span className="text-xs font-medium text-ink/70">{bar.label}</span>
                        <span className={`font-mono text-[13px] font-medium ${valueClass}`}>+{bar.pct}%</span>
                      </div>
                      <div className="hidden lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_52px] lg:items-center lg:gap-3">
                        <span className="text-xs font-medium text-ink/70">{bar.label}</span>
                        <div className="h-[22px] overflow-hidden rounded-md bg-band">
                          <div className={`h-full rounded-md ${fillClass}`} style={{ width: `${widthPct}%` }} />
                        </div>
                        <span className={`text-right font-mono text-[13px] font-medium ${valueClass}`}>+{bar.pct}%</span>
                      </div>
                      <div className="h-3.5 overflow-hidden rounded-[5px] bg-band lg:hidden">
                        <div className={`h-full rounded-[5px] ${fillClass}`} style={{ width: `${widthPct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-ink/8 pt-5 sm:mt-7 sm:pt-[22px]">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption sm:mb-3">
                  <span className="sm:hidden">Where it overlaps with SSP · H1 filings, YoY</span>
                  <span className="hidden sm:inline">Where it overlaps with SSP · H1 2026 filings, YoY</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {MARKET_STATES.map((state) => (
                    <span
                      key={state.abbr}
                      className="inline-flex items-baseline gap-1.5 rounded-[var(--radius-pill)] bg-ink px-3 py-2 text-cream"
                    >
                      <span className="font-mono text-[11px] tracking-[0.06em]">{state.abbr}</span>
                      <span className="font-mono text-[11px] text-gain-dark">{state.v}</span>
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={RESEARCH_REPORT_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-research-mobile"
                className="mt-[22px] flex h-12 w-full items-center justify-center rounded-[var(--radius-pill)] border border-ink/12 text-sm font-semibold text-ink no-underline sm:hidden"
              >
                Read the full research report →
              </a>

              <p className="mt-4 text-[11px] leading-[1.7] text-ink-caption text-pretty sm:hidden">{FOOTNOTE_MOBILE}</p>
              <p className="mt-[18px] hidden text-[11px] leading-[1.7] text-ink-caption text-pretty sm:block">{FOOTNOTE_FULL}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
