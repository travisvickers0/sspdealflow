import { Layout } from "@/components/Layout";
import { Accent, Eyebrow, PrimaryLink, SecondaryLink } from "@/components/ssp";
import { ABOUT_SECTIONS, DONT_DO, LEADERSHIP, OFFERING, PAGE_COPY, STATES, STATS } from "@/content";

export default function About() {
  return (
    <Layout>
      <section className="px-5 pb-14 pt-12 lg:px-6 lg:pb-14 lg:pt-20">
        <div className="ssp-container">
          <Eyebrow>Southern Specialty Properties</Eyebrow>
          <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
            <h1 className="ssp-h1">We buy houses the<br />hard way and show<br />our <Accent>arithmetic.</Accent></h1>
            <p className="text-base leading-[1.75] text-ink-body">{PAGE_COPY.about.lede}</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-[72px] lg:px-6">
        <img src="/assets/company-renovated-exterior.jpg" alt="Renovated white house with a covered front porch and landscaped yard" width={1600} height={941} className="ssp-container block aspect-[21/9] w-full rounded-[var(--radius-panel)] border border-ink-cardline object-cover object-top" />
      </section>

      {ABOUT_SECTIONS.map((section) => (
        <section key={section.n} className="px-5 pb-[72px] lg:px-6">
          <div className="ssp-container grid gap-8 border-t border-ink-hairline pt-11 md:grid-cols-[220px_1fr] lg:gap-14">
            <div><div className="mb-2.5 font-mono text-[11px] tracking-[0.12em] text-brand-accent">{section.n}</div><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-caption">{section.label}</div></div>
            <div className="max-w-[680px]">
              <h2 className="ssp-h2 mb-[22px]">{section.title}</h2>
              <div className="space-y-[18px] text-base leading-[1.75] text-ink-body">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              {"quote" in section && section.quote ? <blockquote className="mt-8 border-l-2 border-brand-accent pl-6 font-serif text-[26px] italic leading-[1.35]">{section.quote}</blockquote> : null}
            </div>
          </div>
        </section>
      ))}

      <section id="leadership" className="px-5 pb-[72px] lg:px-6">
        <div className="ssp-container grid gap-8 border-t border-ink-hairline pt-11 md:grid-cols-[220px_1fr] lg:gap-14">
          <div><div className="mb-2.5 font-mono text-[11px] tracking-[0.12em] text-brand-accent">06</div><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-caption">Leadership</div></div>
          <div className="grid gap-5 lg:grid-cols-2">
            {LEADERSHIP.map((member) => (
              <article key={member.name} className="grid grid-cols-[96px_1fr] overflow-hidden rounded-[var(--radius-card-mobile)] border border-ink-cardline bg-white shadow-[var(--shadow-card)] lg:block lg:rounded-[var(--radius-card)]">
                <img src={member.image} alt={`${member.name} portrait`} width={640} height={800} loading="lazy" decoding="async" className="aspect-[4/5] w-full self-start object-cover object-top" />
                <div className="p-[18px]"><h2 className="mb-1 text-[15px] font-bold">{member.name}</h2><p className="mb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-brand-accent">{member.role}</p><p className="text-[13px] leading-[1.7] text-ink-body">{member.body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-[72px] lg:px-6">
        <div className="ssp-container grid gap-8 border-t border-ink-hairline pt-11 md:grid-cols-[220px_1fr] lg:gap-14">
          <div><div className="mb-2.5 font-mono text-[11px] tracking-[0.12em] text-brand-accent">07</div><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-caption">Where we operate</div></div>
          <div>
            <div className="ssp-grid-light grid-cols-3 rounded-2xl sm:grid-cols-5">
              {STATES.map((state) => <div key={state.code} className="bg-paper px-3.5 py-[18px]"><div className="mb-1 font-mono text-lg font-medium">{state.code}</div><div className="text-[9px] font-semibold uppercase tracking-[0.06em] text-ink-caption">{state.name}</div></div>)}
            </div>
            <p className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">{STATES.length} states · As of {OFFERING.asOf}</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container grid gap-12 rounded-[var(--radius-panel)] bg-panel px-[22px] py-[26px] lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-[52px]">
          <div><Eyebrow dark>What we don't do</Eyebrow><h2 className="ssp-h2 text-cream">The list matters as much as the other one.</h2></div>
          <div className="ssp-grid-dark grid-cols-1 rounded-2xl sm:grid-cols-2">
            {DONT_DO.map((item) => <p key={item} className="bg-panel p-5 text-sm leading-[1.65] text-muted-dark">{item}</p>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 text-center lg:px-6">
        <div className="mx-auto max-w-[820px]">
          <h2 className="ssp-h2 mb-5">Start with the <Accent>record.</Accent></h2>
          <p className="mb-7 text-base leading-[1.75] text-ink-body">{STATS.realizedExitsDisplay} closed deals, including the {STATS.losingDeals} that lost money, with purchase price, all-in cost, sale price, and days held on every one.</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryLink href="/track-record" testId="button-track-record-about">View Track Record →</PrimaryLink>
            <SecondaryLink href="/qualify" testId="button-request-access-about">Request Info</SecondaryLink>
          </div>
        </div>
      </section>
    </Layout>
  );
}
