import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Property } from "@shared/schema";
import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow, HairlineLink, PhotoPlaceholder, PrimaryLink, SecondaryLink, SectionHeading, StatGrid } from "@/components/ssp";
import { DISCLAIMERS, HEADLINE_TERMS, OFFERING, PAGE_COPY, SPREAD_ROWS, STATES, STATS } from "@/content";
import { useProperties } from "@/hooks/useProperties";
import townhouseExterior from "@assets/imgi_1237_261dd436aacd472b2ca82d0308c80a6f-sr_576_384_1788579832975.jpg";
import furnishedTownhouseInterior from "@assets/DSC02759_VS_1788579883332.jpg";
import townhouseGameRoom from "@assets/DSC02725_VS_1788579928770.jpg";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function InventoryCard({ property }: { property: Property }) {
  const projectedProfit = Math.max(0, property.bpoValue - property.purchasePrice - property.rehabBudget);
  const status = property.status === "needs_funding" || property.status === "AVAILABLE" ? "OPEN" : property.status.toUpperCase();
  return (
    <Link
      href={`/properties/${property.slug ?? property.id}`}
      role="button"
      tabIndex={0}
      data-testid={`card-property-${property.id}`}
      className="card-hover overflow-hidden rounded-[var(--radius-card)] border border-ink-cardline bg-white shadow-[var(--shadow-card)]"
    >
      <div className="relative">
        <PhotoPlaceholder label="Property photo" src={property.mainPhotoUrl} alt={property.address} />
        <span className="absolute left-3 top-3 rounded-[var(--radius-status)] bg-brand-accent px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.07em] text-white">{status}</span>
      </div>
      <div className="p-[18px]">
        <h3 className="mb-1 truncate text-[15px] font-bold">{property.address}</h3>
        <p className="mb-4 text-xs text-ink-caption">{property.city}, {property.state}</p>
        <div className="ssp-grid-light grid-cols-3 rounded-[var(--radius-metric)] border-0">
          {[
            { label: "Proj. Profit", value: projectedProfit ? money.format(projectedProfit) : "—", gain: true },
            { label: "Capital", value: money.format(property.estimatedEquity) },
            { label: "Target Hold", value: property.holdPeriodMonths ? `${property.holdPeriodMonths} mo` : "—" },
          ].map((metric) => (
            <div key={metric.label} className="min-w-0 bg-paper px-3 py-2.5">
              <div className={`mb-1 truncate font-mono text-sm font-medium leading-none ${metric.gain ? "text-gain" : "text-ink"}`}>{metric.value}</div>
              <div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-ink-caption">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const { data: properties = [] } = useProperties();
  const heroRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const heroProperties = properties
    .filter((property) => property.status !== "SOLD" && property.mainPhotoUrl)
    .slice()
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    })
    .slice(0, 5);
  const heroProperty = heroProperties[heroIndex % Math.max(heroProperties.length, 1)];

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setHeroIndex(0);
  }, [heroProperties.map((property) => property.id).join(",")]);

  useEffect(() => {
    if (reduceMotion || heroPaused || !heroVisible || heroProperties.length < 2) return;
    const interval = window.setInterval(
      () => setHeroIndex((current) => (current + 1) % heroProperties.length),
      7000,
    );
    return () => window.clearInterval(interval);
  }, [heroPaused, heroProperties.length, heroVisible, reduceMotion]);

  const recordStats = [
    { label: "Realized Exits", value: STATS.realizedExitsDisplay },
    { label: "Net Profit Realized", value: STATS.profitRealizedDisplay, tone: "gain" as const },
    { label: "Capital Deployed", value: STATS.capitalDeployedDisplay },
    { label: "Median Hold", value: STATS.medianHoldDisplay },
  ];

  return (
    <Layout>
      <section ref={heroRef} className="px-5 pb-14 pt-12 lg:px-6 lg:pb-14 lg:pt-16">
        <div className="ssp-container grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow live>{PAGE_COPY.home.eyebrow}</Eyebrow>
            <h1 className="mb-[22px] text-[40px] font-bold leading-[0.92] tracking-[-0.03em] sm:text-[clamp(44px,5.3vw,76px)] sm:leading-[0.88]">
              <span className="relative -left-[2px]">Twelve percent,</span><br />secured by houses<br />we own <Accent>{PAGE_COPY.home.accent}</Accent>
            </h1>
            <p className="mb-8 max-w-[520px] text-base leading-[1.75] text-ink-body">{PAGE_COPY.home.lede}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href="/fund" testId="button-see-offering">See the offering →</PrimaryLink>
              <SecondaryLink href="/track-record" testId="button-track-record-hero">Read the track record</SecondaryLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <Link
              href={heroProperty ? `/properties/${heroProperty.slug ?? heroProperty.id}` : "/properties"}
              aria-label={heroProperty ? `View ${heroProperty.address}` : "View current inventory"}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              onFocus={() => setHeroPaused(true)}
              onBlur={() => setHeroPaused(false)}
              className="group relative col-span-2 block aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-ink-cardline bg-paper shadow-[var(--shadow-hero)]"
            >
              <AnimatePresence initial={false}>
                {heroProperty?.mainPhotoUrl ? (
                  <motion.img
                    key={heroProperty.id}
                    src={heroProperty.mainPhotoUrl}
                    alt={`${heroProperty.address}, ${heroProperty.city}, ${heroProperty.state}`}
                    className="absolute inset-0 size-full object-cover"
                    initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.025 }}
                    animate={{ opacity: 1, scale: reduceMotion ? 1 : 1.065 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: reduceMotion ? 0 : 1.1, ease: "easeInOut" },
                      scale: { duration: 7.5, ease: "linear" },
                    }}
                  />
                ) : (
                  <PhotoPlaceholder label="Property photo" className="absolute inset-0" />
                )}
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute left-3.5 top-3.5 rounded-[var(--radius-status)] bg-brand-accent px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.07em] text-white">Fund inventory · Owned free and clear</div>
              {heroProperty && (
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white">
                  <div>
                    <div className="text-sm font-bold">{heroProperty.address}</div>
                    <div className="mt-0.5 text-[11px] text-white/75">{heroProperty.city}, {heroProperty.state}</div>
                  </div>
                  <span className="text-xs font-semibold opacity-80 transition-transform group-hover:translate-x-0.5">View property →</span>
                </div>
              )}
            </Link>
            <div className="rounded-[var(--radius-card)] bg-brand-accent p-5 text-white">
              <div className="mb-1.5 font-mono text-[clamp(32px,3.2vw,44px)] font-medium leading-none tracking-[-0.02em]">{OFFERING.couponDisplay}</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/55">Annual Coupon</div>
            </div>
            <div className="rounded-[var(--radius-card)] border border-ink-cardline bg-white p-5 shadow-[var(--shadow-hero)]">
              <div className="mb-1.5 font-mono text-[clamp(34px,3.4vw,46px)] font-medium leading-none tracking-[-0.02em]">{OFFERING.raiseShort}</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-micro">Target Raise</div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center overflow-hidden bg-ink py-3.5">
        <div className="shrink-0 border-r border-white/7 px-5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/25 lg:px-6">Active across</div>
        <div className="ticker-mask flex-1 overflow-hidden">
          <div className="ssp-ticker flex w-max items-center">
            {[...STATES, ...STATES].map((state, index) => (
              <span key={`${state.code}-${index}`} className="flex items-center gap-2 border-r border-white/7 px-[22px]">
                <span className="size-1 rounded-full bg-brand-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">{state.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="px-5 pb-10 pt-14 lg:px-6">
        <div className="ssp-container">
          <Eyebrow>Indicative Terms</Eyebrow>
          <StatGrid items={HEADLINE_TERMS} columns="grid-cols-2 lg:grid-cols-3" />
          {/* TODO: counsel review */}
          <Disclaimer className="mt-3.5 max-w-[900px]">{DISCLAIMERS.terms}</Disclaimer>
        </div>
      </section>

      <section className="px-5 pb-[72px] pt-10 lg:px-6">
        <div className="ssp-container">
          <Eyebrow>The Realized Record</Eyebrow>
          <StatGrid items={recordStats} columns="grid-cols-2 lg:grid-cols-4" />
          <div className="mt-3.5 flex flex-wrap justify-between gap-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">Unaudited · As of {OFFERING.asOf}</p>
            <Disclaimer className="max-w-[660px]">All sales from September 2025 through August 2026, tracked deal by deal in the company's operations database. Seven deals lost money, totaling {STATS.lossCapitalShareDisplay} of capital deployed; all seven are published in the track record. Past performance does not guarantee future results.</Disclaimer>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container rounded-[var(--radius-panel)] bg-panel px-[22px] py-[26px] lg:px-12 lg:py-14">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading eyebrow="The Spread" dark>What the machine earns,<br />and what the note <Accent>costs.</Accent></SectionHeading>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-muted-dark">{PAGE_COPY.home.spreadBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <p className="mt-[22px] font-mono text-[10px] uppercase tracking-[0.1em] text-dim-dark">{STATS.realizedExitsDisplay} realized exits · Sep 2025–Aug 2026 · Unaudited</p>
            </div>
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-hairline-dark">
              {SPREAD_ROWS.map((row) => (
                <div key={row.label} className={`flex items-center justify-between gap-5 border-b border-hairline-dark px-5 py-4 last:border-b-0 ${row.accent ? "bg-brand-accent/10" : ""}`}>
                  <span className={`text-[13px] font-medium ${row.strong || row.accent ? "text-cream" : "text-muted-dark"}`}>{row.label}</span>
                  <span className={`font-mono text-[15px] font-medium tracking-[-0.02em] ${row.accent ? "text-brand-accent" : row.gain ? "text-gain-dark" : "text-cream"}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-6">
        <div className="ssp-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 grid grid-cols-2 gap-2.5 sm:gap-3 lg:order-1">
              <div className="flex aspect-square min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-[16px] border border-ink-cardline bg-white p-3 shadow-[var(--shadow-card)] sm:gap-4 sm:rounded-[20px] sm:p-6">
                <div>
                  <div className="font-mono text-[clamp(36px,5vw,56px)] font-medium leading-[0.95] tracking-[-0.03em] text-ink">
                    {STATS.realizedExitsDisplay}
                  </div>
                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-micro">Realized exits</p>
                </div>
                <div className="flex h-6 items-end gap-0.5 sm:h-9 sm:gap-1" aria-hidden="true">
                  {[60, 60, 65, 70, 75, 80, 85, 90, 95, 100].map((height, index) => (
                    <span
                      key={`${height}-${index}`}
                      className={`flex-1 rounded-full ${index === 9 ? "bg-brand-accent" : index > 4 ? "bg-[#d5cec1]" : "bg-[#e6e0d6]"}`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="flex items-end justify-between gap-1.5">
                  <div>
                    <div className="text-[8px] font-semibold sm:text-[11px]">{STATS.closedIn2026Display} closed Jan–Aug 2026</div>
                    <div className="mt-0.5 text-[7px] text-ink-caption sm:text-[9px]">{STATS.realizedExitsDisplay} total · Sep 2025–Aug 2026</div>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[6px] uppercase tracking-[0.05em] text-gain sm:text-[7px] sm:tracking-[0.08em]"><span className="size-1 rounded-full bg-gain sm:size-1.5" />Unaudited</div>
                </div>
              </div>
              <div className="relative flex aspect-square min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-[16px] bg-brand-accent p-3 text-white shadow-[var(--shadow-card)] sm:gap-4 sm:rounded-[20px] sm:p-6">
                <div className="absolute -bottom-16 -right-10 size-52 rounded-full bg-black/10" />
                <div className="absolute -bottom-8 right-5 size-28 rounded-full bg-black/10" />
                <p className="relative text-[9px] font-semibold uppercase tracking-[0.12em] text-white/70">Net profit realized</p>
                <div className="relative">
                  <div className="font-mono text-[clamp(28px,4vw,52px)] font-medium leading-[0.9] tracking-[-0.04em]">
                    {STATS.profitRealizedDisplay}
                  </div>
                  <p className="mt-2 font-serif text-[10px] italic leading-[1.2] text-white/85 sm:mt-3 sm:text-[clamp(12px,1.5vw,18px)] sm:leading-[1.3]">
                    on {STATS.capitalDeployedDisplay} deployed, across {STATS.realizedExitsDisplay} exits in twelve months.
                  </p>
                </div>
                <div className="relative flex items-center gap-2">
                  <div className="flex">
                    {STATES.slice(0, 4).map((state, index) => <span key={state.code} className={`grid size-5 place-items-center rounded-full border-2 border-brand-accent bg-ink font-mono text-[6px] ${index ? "-ml-1.5" : ""}`}>{state.code}</span>)}
                  </div>
                  <span className="text-[8px] font-semibold sm:text-[10px]">{STATES.length} states</span>
                </div>
              </div>
              <div className="flex aspect-square min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-[16px] bg-ink p-3 text-cream shadow-[var(--shadow-card)] sm:gap-4 sm:rounded-[20px] sm:p-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b6158]">Median hold</p>
                <div>
                  <div className="mb-2 flex justify-between font-mono text-[6px] uppercase tracking-[0.07em] text-[#6b6158]">
                    <span>Buy</span><span>Renovate</span><span>List</span><span>Close</span>
                  </div>
                  <div className="flex h-2 gap-0.5">
                    <div className="flex-[8] rounded-full bg-[#2a2724]" /><div className="flex-[38] rounded-full bg-[#6b6158]" /><div className="flex-[20] rounded-full bg-[#a89e91]" /><div className="flex-[20] rounded-full bg-brand-accent" />
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[8px] text-[#a89e91]">
                    <span>Day 0</span><span>Day 86</span>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div className="font-mono text-[clamp(32px,4vw,44px)] font-medium leading-[0.95] tracking-[-0.03em]">{STATS.medianHoldDisplay}</div>
                  <div className="text-right text-[6px] leading-[1.4] text-[#a89e91] sm:text-[8px] sm:leading-[1.5]">
                    <div>{STATS.capitalWeightedHoldDays}d capital-weighted</div>
                    <div>Median of {STATS.realizedExitsDisplay} exits</div>
                  </div>
                </div>
              </div>
              <div className="flex aspect-square min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-[16px] border border-ink-cardline bg-[#e6e0d6] p-3 shadow-[var(--shadow-card)] sm:gap-4 sm:rounded-[20px] sm:p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-caption">States active</p>
                  <div className="grid grid-cols-5 gap-1">
                    {STATES.map((state, index) => (
                      <span key={state.code} className={`rounded py-1 text-center font-mono text-[6px] sm:rounded-md sm:py-1.5 sm:text-[7px] ${index < 5 ? "bg-ink text-cream" : "bg-white/60 text-ink-caption"}`}>
                        {state.code}
                      </span>
                    ))}
                  </div>
                <div className="flex justify-end">
                  <div className="text-right font-mono text-[clamp(36px,5vw,56px)] font-medium leading-[0.95] tracking-[-0.03em] text-ink">{STATES.length}</div>
                </div>
              </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="Who We Are">An operating company<br />behind a secured <Accent>note.</Accent></SectionHeading>
            <div className="mt-6 space-y-[18px] text-base leading-[1.75] text-ink-body">{PAGE_COPY.home.whoBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="mt-8"><HairlineLink href="/about" testId="link-about">About the company →</HairlineLink></div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 lg:px-6">
        <div className="ssp-container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Current Inventory">What the capital buys.</SectionHeading>
            <HairlineLink href="/properties" testId="link-all-deals">View All →</HairlineLink>
          </div>
          {properties.length ? (
            <div className="grid gap-[22px] md:grid-cols-3">{properties.slice(0, 3).map((property) => <InventoryCard key={property.id} property={property} />)}</div>
          ) : (
            <div className="ssp-grid-light grid-cols-1 rounded-[var(--radius-card)] md:grid-cols-3">
              {["Acquisition inventory", "Renovation inventory", "Listed inventory"].map((label) => <PhotoPlaceholder key={label} label={label} className="bg-paper" />)}
            </div>
          )}
          <Disclaimer className="mt-[22px] max-w-[820px]">{DISCLAIMERS.projected}</Disclaimer>
        </div>
      </section>

      <section className="bg-band px-5 py-20 lg:px-6">
        <div className="ssp-container grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading eyebrow="Development Arm">We also build from the ground up.</SectionHeading>
            <p className="mb-6 mt-5 text-base leading-[1.75] text-ink-body">{PAGE_COPY.home.development}</p>
            <HairlineLink href="/development" testId="link-development">See the projects →</HairlineLink>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Townhouse exterior", src: townhouseExterior },
              { label: "Furnished townhouse interior", src: furnishedTownhouseInterior },
              { label: "Townhouse game room", src: townhouseGameRoom },
            ].map(({ label, src }) => (
              <PhotoPlaceholder
                key={label}
                label={label}
                src={src}
                alt={src ? "Completed townhouse interior with exposed beams, fireplace, and open kitchen" : undefined}
                aspect="3/4"
                className="rounded-2xl border border-ink-cardline"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 text-center lg:px-6">
        <div className="mx-auto max-w-[820px]">
          <h2 className="ssp-h2 mb-[22px]">Read the offering<br />before you <Accent>lend.</Accent></h2>
          <p className="mb-[30px] text-base leading-[1.75] text-ink-body">{PAGE_COPY.home.closing}</p>
          <PrimaryLink href="/qualify" testId="button-request-overview-home-footer">Request the Overview →</PrimaryLink>
          {/* TODO: counsel review */}
          <Disclaimer className="mt-[26px]">{DISCLAIMERS.homeClosing}</Disclaimer>
        </div>
      </section>

      {!heroVisible ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-hairline bg-paper/96 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-[14px] sm:hidden [&>a]:w-full">
          <PrimaryLink href="/qualify" testId="button-request-overview-sticky">Request the Overview →</PrimaryLink>
        </div>
      ) : null}
    </Layout>
  );
}
