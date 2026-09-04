import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow, PrimaryLink, SecondaryLink, SectionHeading, StatGrid } from "@/components/ssp";
import {
  COUPON_OPTIONS,
  COVERAGE,
  DILIGENCE,
  DISCLAIMERS,
  ENGINE_ROWS,
  HEADLINE_TERMS,
  OFFERING,
  PAGE_COPY,
  PROCESS,
  PROTECTIONS,
  RISKS,
  STATS,
  TERM_SHEET,
} from "@/content";

export default function Fund() {
  return (
    <Layout>
      <section className="px-5 pb-12 pt-12 lg:px-6 lg:pb-16 lg:pt-[72px]">
        <div className="ssp-container grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow live>{OFFERING.rule} · {OFFERING.status}</Eyebrow>
            <p className="mb-[18px] text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-caption">{OFFERING.entity}</p>
            <h1 className="ssp-h1 mb-[22px] max-w-[650px]">
              Ten million dollars,<br />at twelve percent,<br />for thirty-six <Accent>months.</Accent>
            </h1>
            <p className="mb-8 max-w-[540px] text-base leading-[1.75] text-ink-body">{PAGE_COPY.fund.lede}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href="/qualify" testId="button-request-overview-fund">Request the Overview →</PrimaryLink>
              <SecondaryLink href="/track-record" testId="button-track-record-fund">See the {STATS.realizedExitsDisplay}-deal record</SecondaryLink>
            </div>
          </div>
          <div className="rounded-[var(--radius-panel)] bg-panel px-6 pb-3 pt-7 sm:px-9 sm:pt-[34px]">
            <div className="flex items-baseline justify-between gap-4 pb-[22px]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cream">Indicative Terms</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-dim-dark">{OFFERING.rule}</span>
            </div>
            {HEADLINE_TERMS.map((term) => (
              <div key={term.label} className="flex items-baseline justify-between gap-6 border-t border-term-row py-[22px]">
                <span className="text-[10px] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-dim-dark">{term.label}</span>
                <span className="whitespace-nowrap font-mono text-[clamp(18px,1.6vw,22px)] font-medium leading-[1.15] tracking-[-0.02em] text-cream">{term.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 pt-4 lg:px-6">
        <div className="ssp-container">
          <StatGrid items={COVERAGE} />
          <Disclaimer className="mt-3.5 max-w-[900px]">{DISCLAIMERS.coverage}</Disclaimer>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="Why This Offering Exists">Cheaper for us. Simpler<br />for <Accent>you.</Accent></SectionHeading>
          <div className="max-w-[680px] space-y-[18px] text-base leading-[1.75] text-ink-body">
            {PAGE_COPY.fund.why.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container rounded-[var(--radius-panel)] bg-panel px-[22px] py-[26px] lg:px-12 lg:py-14">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading eyebrow="The Engine" dark>Fifteen point nine percent,<br />ninety-three <Accent>days.</Accent></SectionHeading>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-muted-dark">
                {PAGE_COPY.fund.engine.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <p className="mt-[22px] font-mono text-[10px] uppercase leading-[1.7] tracking-[0.08em] text-dim-dark">{PAGE_COPY.fund.method}</p>
            </div>
            <div className="overflow-x-auto rounded-[var(--radius-card)] border border-hairline-dark">
              <div className="grid min-w-[520px] grid-cols-[1.5fr_1fr_.9fr_1fr] gap-4 border-b border-hairline-dark bg-panel-raised px-6 py-3.5 text-right text-[9px] font-semibold uppercase tracking-[0.1em] text-dim-dark">
                <span className="text-left">Cohort</span><span>CoC / Cycle</span><span>Hold</span><span>Annualized</span>
              </div>
              {ENGINE_ROWS.map((row) => (
                <div key={row.label} className={`grid min-w-[520px] grid-cols-[1.5fr_1fr_.9fr_1fr] items-center gap-4 border-b border-hairline-dark px-6 py-4 last:border-b-0 ${row.featured ? "bg-panel-raised" : "bg-panel"}`}>
                  <div><div className="text-[13px] font-semibold text-cream">{row.label}</div><div className="mt-0.5 font-mono text-[10px] text-dim-dark">{row.count}</div></div>
                  <span className="text-right font-mono text-sm font-medium text-cream">{row.coc}</span>
                  <span className="text-right font-mono text-sm font-medium text-muted-dark">{row.hold}</span>
                  <span className={`text-right font-mono text-sm font-medium ${row.featured ? "text-gain-dark" : "text-muted-dark"}`}>{row.annualized}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="The Offering">Indicative terms.</SectionHeading>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">Prepared {OFFERING.prepared}</p>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-ink-cardline bg-white shadow-[var(--shadow-card)]">
            {TERM_SHEET.map((row) => (
              <div key={row.label} className="grid gap-3 border-b border-ink-cardline px-5 py-5 last:border-b-0 md:grid-cols-[220px_1fr] md:px-7">
                <div className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-caption">{row.label}</div>
                <div className="text-[15px] leading-[1.7] text-ink">{row.value}</div>
              </div>
            ))}
          </div>
          <Disclaimer className="mt-3.5 max-w-[900px]">{DISCLAIMERS.termSheet}</Disclaimer>
        </div>
      </section>

      <section className="bg-band px-5 py-20 lg:px-6">
        <div className="ssp-container">
          <SectionHeading eyebrow="Coupon Structures">Three ways to take the interest.</SectionHeading>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {COUPON_OPTIONS.map((option) => (
              <div key={option.rate} className={`rounded-[var(--radius-card)] border p-7 shadow-[var(--shadow-card)] ${option.featured ? "border-brand-accent bg-brand-accent text-white" : "border-ink-cardline bg-white text-ink"}`}>
                <div className={`mb-3 font-mono text-[clamp(34px,3.4vw,46px)] font-medium leading-none tracking-[-0.02em] ${option.featured ? "text-white" : "text-ink"}`}>{option.rate}</div>
                <div className="mb-2.5 text-[15px] font-bold">{option.title}</div>
                <p className={`text-sm leading-[1.7] ${option.featured ? "text-white/72" : "text-ink-body"}`}>{option.body}</p>
              </div>
            ))}
          </div>
          <Disclaimer className="mt-[18px] max-w-[900px]">{DISCLAIMERS.coupon}</Disclaimer>
        </div>
      </section>

      <section className="px-5 pb-10 pt-20 lg:px-6">
        <div className="ssp-container">
          <SectionHeading eyebrow="How Your Investment Is Protected">Four layers, all <Accent>documented.</Accent></SectionHeading>
          <p className="mt-5 max-w-[680px] text-base leading-[1.75] text-ink-body">Each is written into an instrument you or your counsel can verify, rather than asserted in a deck.</p>
        </div>
      </section>
      <section className="px-5 pb-10 lg:px-6">
        <div className="ssp-container">
          {PROTECTIONS.map((item) => (
            <article key={item.n} className="grid gap-8 border-t border-ink-hairline py-11 md:grid-cols-[220px_1fr] lg:gap-10">
              <div><div className="mb-3 font-mono text-[11px] tracking-[0.12em] text-brand-accent">{item.n}</div><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-caption">{item.label}</div></div>
              <div className="max-w-[680px]"><h3 className="mb-[18px] text-[clamp(22px,2.2vw,28px)] font-bold leading-[1.15] tracking-[-0.02em]">{item.title}</h3><div className="space-y-4 text-base leading-[1.75] text-ink-body">{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20 pt-10 lg:px-6">
        <div className="ssp-container rounded-[var(--radius-panel)] bg-panel px-[22px] py-[26px] lg:px-12 lg:py-14">
          <div className="grid gap-12 lg:grid-cols-[.8fr_2fr] lg:gap-14">
            <div><SectionHeading eyebrow="Risk Factors" dark>Stated first <Accent>by us.</Accent></SectionHeading><p className="mt-5 text-[15px] leading-[1.75] text-muted-dark">The Private Placement Memorandum will contain complete risk factors. Management considers the following material, and includes the items your diligence would surface anyway.</p></div>
            <div className="ssp-grid-dark grid-cols-1 rounded-2xl md:grid-cols-2">
              {RISKS.map((risk) => <article key={risk.title} className="bg-panel p-[22px]"><h3 className="mb-2 text-sm font-bold text-cream">{risk.title}</h3><p className="text-[13px] leading-[1.7] text-muted-dark">{risk.body}</p></article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container">
          <SectionHeading eyebrow="Process">How the offering proceeds.</SectionHeading>
          <div className="ssp-grid-light mt-9 grid-cols-1 rounded-[var(--radius-card)] sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step) => <article key={step.n} className="bg-paper p-7"><div className="mb-[22px] font-mono text-[11px] tracking-[0.1em] text-brand-accent">{step.n}</div><h3 className="mb-2.5 text-lg font-bold">{step.title}</h3><p className="text-sm leading-[1.7] text-ink-body">{step.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container rounded-[var(--radius-card)] bg-band px-[22px] py-8 lg:px-10 lg:py-11">
          <Eyebrow>Available In Diligence</Eyebrow>
          <div className="grid gap-x-10 gap-y-3.5 md:grid-cols-2">
            {DILIGENCE.map((item) => <div key={item} className="flex items-start gap-3"><span className="mt-2 size-[5px] shrink-0 rounded-full bg-brand-accent" /><span className="text-[15px] leading-[1.7] text-ink-body">{item}</span></div>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 text-center lg:px-6">
        <div className="mx-auto max-w-[820px]">
          <h2 className="ssp-h2 mb-[22px]">Start with the <Accent>tape.</Accent></h2>
          <p className="mb-[30px] text-base leading-[1.75] text-ink-body">{PAGE_COPY.fund.closing}</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryLink href="/qualify" testId="button-request-overview-fund-cta">Request the Overview →</PrimaryLink>
            <SecondaryLink href="/contact" testId="button-contact-fund">Talk to us</SecondaryLink>
          </div>
          {/* TODO: counsel review */}
          <Disclaimer className="mt-[30px]">{DISCLAIMERS.preliminary}</Disclaimer>
        </div>
      </section>
    </Layout>
  );
}
