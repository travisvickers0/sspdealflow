import { useState } from "react";
import { Link, useRoute } from "wouter";
import { Layout } from "@/components/Layout";
import { Disclaimer, LoadingState, PhotoPlaceholder, PrimaryLink } from "@/components/ssp";
import { DISCLAIMERS } from "@/content";
import { useProperty } from "@/hooks/useProperties";
import { formatFullMoney } from "@/lib/format";
import { useAuth } from "@/hooks/useAuth";
import { MemberDealDetails } from "@/components/MemberDealDetails";

function statusLabel(status: string) {
  if (status === "AVAILABLE" || status === "needs_funding") return "OPEN";
  if (status === "committed") return "COMMITTED";
  if (status === "funded") return "FUNDED";
  if (status === "archived") return "SOLD";
  return status.toUpperCase();
}

export default function PropertyDetail() {
  const [, publicParams] = useRoute("/properties/:slug");
  const [, legacyParams] = useRoute("/property/:slug");
  const slug = publicParams?.slug ?? legacyParams?.slug;
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: property, isLoading, error } = useProperty(slug, isAuthenticated);
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading || authLoading) return <Layout creamShell={false}><LoadingState dark /></Layout>;
  if (error) return <Layout creamShell={false}><div className="ssp-section text-center text-muted-dark">Unable to load deal details. Please refresh or <Link href="/signin" className="underline">sign in again</Link>.</div></Layout>;
  if (!property) return <Layout creamShell={false}><div className="ssp-section text-center text-muted-dark">Property not found.</div></Layout>;

  const images = [property.mainPhotoUrl, ...(property.galleryPhotoUrls ?? [])].filter((image): image is string => Boolean(image));
  const displayImages = images.length ? images : [null];
  const status = statusLabel(property.status);
  const specs = [
    ["Beds", String(property.beds)],
    ["Baths", String(property.baths)],
    ["Sq Ft", property.squareFeet.toLocaleString("en-US")],
    ["Built", "On request"],
    ["Source", "On request"],
    ["Status", status],
  ];
  const economics = [
    { label: "Purchase price", value: formatFullMoney(property.purchasePrice), projected: false },
    { label: "Renovation budget", value: formatFullMoney(property.rehabBudget), projected: true },
    { label: "Comparable sale estimate", value: formatFullMoney(property.bpoValue), projected: true },
    { label: "Capital required", value: formatFullMoney(property.estimatedEquity), projected: true },
  ];

  return (
    <Layout creamShell={false}>
      <section className="px-5 pb-28 pt-8 lg:px-6 lg:pb-[72px]">
        <div className="mx-auto max-w-[1280px]">
          <Link href="/properties" data-testid="link-back-deals" className="mb-[22px] inline-flex min-h-11 items-center text-xs font-semibold text-muted-dark hover:text-cream">← All deals</Link>

          <div className="relative overflow-hidden rounded-2xl border border-hairline-dark bg-panel-raised">
            <div
              className="flex h-60 snap-x snap-mandatory overflow-x-auto lg:h-[340px] lg:overflow-hidden"
              onScroll={(event) => {
                if (window.innerWidth >= 1024) return;
                const element = event.currentTarget;
                setActiveImage(Math.round(element.scrollLeft / element.clientWidth));
              }}
            >
              {displayImages.map((image, index) => (
                <div key={`${image ?? "placeholder"}-${index}`} className={`h-full w-full shrink-0 snap-center ${index === activeImage ? "lg:block" : "lg:hidden"}`}>
                  <PhotoPlaceholder label={`Property photo ${index + 1}`} dark src={image} alt={`${property.address}, view ${index + 1}`} aspect="auto" className="h-full" />
                </div>
              ))}
            </div>
            <div className="absolute right-4 top-[204px] rounded-[var(--radius-pill)] bg-ink/75 px-3 py-1 font-mono text-[10px] text-cream lg:hidden">{activeImage + 1} / {displayImages.length}</div>
            <div className="hidden gap-2.5 overflow-x-auto p-3.5 lg:flex">
              {displayImages.map((image, index) => (
                <button
                  key={`${image ?? "thumb"}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  data-testid={`button-gallery-${index + 1}`}
                  aria-label={`View property image ${index + 1}`}
                  className={`h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[var(--radius-metric)] border ${activeImage === index ? "border-brand-accent" : "border-hairline-dark"}`}
                >
                  <PhotoPlaceholder label="" dark src={image} alt="" aspect="1/1" className="h-full" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
            <div>
              <h1 className="mb-2.5 text-[clamp(32px,3.6vw,46px)] font-bold leading-none tracking-[-0.03em] text-cream">{property.address}</h1>
              <p className="mb-8 text-[15px] text-muted-dark">{property.city}, {property.state} · Property acquisition</p>

              <div className="mb-[18px] flex items-center gap-3"><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim-dark">Property</span><div className="h-px flex-1 bg-hairline-dark" /></div>
              <div className="ssp-grid-dark mb-10 grid-cols-2 rounded-2xl sm:grid-cols-3">
                {specs.map(([label, value]) => <div key={label} className="bg-panel px-3.5 py-[18px]"><div className="mb-1.5 font-mono text-[17px] font-medium leading-none text-cream">{value}</div><div className="text-[9px] font-semibold uppercase tracking-[0.09em] text-dim-dark">{label}</div></div>)}
              </div>

              <div className="mb-[18px] flex items-center gap-3"><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim-dark">Projected economics</span><div className="h-px flex-1 bg-hairline-dark" /></div>
              <div className="mb-3 overflow-hidden rounded-2xl border border-hairline-dark">
                {economics.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-5 border-b border-hairline-dark px-[22px] py-[15px] last:border-b-0">
                    <span className="text-[13px] text-muted-dark">{row.label}</span>
                    <div className="text-right">
                      <span className="font-mono text-sm font-medium tracking-[-0.02em] text-cream">{row.value}</span>
                      {row.projected ? <span className="mt-1 block max-w-[190px] text-[9px] leading-[1.4] text-dim-dark">Estimate; not a return to noteholders.</span> : null}
                    </div>
                  </div>
                ))}
              </div>
              <Disclaimer dark>{DISCLAIMERS.projected}</Disclaimer>
              {isAuthenticated && <MemberDealDetails property={property} />}

              {property.description ? (
                <div className="mt-10">
                  <div className="mb-[18px] flex items-center gap-3"><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim-dark">Property notes</span><div className="h-px flex-1 bg-hairline-dark" /></div>
                  <p className="text-sm leading-[1.7] text-muted-dark">{property.description}</p>
                </div>
              ) : null}
            </div>

            <aside className="sticky top-[92px] hidden overflow-hidden rounded-[var(--radius-card)] border border-hairline-dark bg-panel-raised lg:block">
              <div className="flex items-center justify-between border-b border-hairline-dark bg-info/10 px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-info"><span className="ssp-pulse size-2 rounded-full bg-info" />{status}</div>
                <span className="text-[10px] uppercase tracking-[0.08em] text-dim-dark">Live</span>
              </div>
              <div className="p-6">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-dim-dark">Capital required</div>
                <div className="mb-1 font-mono text-[38px] font-medium leading-none tracking-[-0.02em] text-cream">{formatFullMoney(property.estimatedEquity)}</div>
                <p className="mb-[22px] text-[9px] text-dim-dark">Estimate; not a return to noteholders.</p>
                <div className="ssp-grid-dark mb-[22px] grid-cols-2 rounded-[var(--radius-metric)] border-0">
                  <div className="bg-panel-cell p-3.5"><div className="mb-1.5 font-mono text-[15px] text-gain-dark">{property.totalProjectProfit ? formatFullMoney(property.totalProjectProfit) : "On request"}</div><div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-dim-dark">Proj. Profit</div></div>
                  <div className="bg-panel-cell p-3.5"><div className="mb-1.5 font-mono text-[15px] text-cream">{property.holdPeriodMonths ? `${property.holdPeriodMonths} mo` : "On request"}</div><div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-dim-dark">Target Hold</div></div>
                </div>
                <Disclaimer dark className="mb-5">{DISCLAIMERS.projected}</Disclaimer>
                <PrimaryLink href={isAuthenticated ? "/contact" : "/signin"} testId="button-request-underwriting" accent>{isAuthenticated ? "Discuss This Deal →" : "Log In for Full Details →"}</PrimaryLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline-dark bg-panel-raised/96 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur lg:hidden [&>a]:w-full">
        <PrimaryLink href={isAuthenticated ? "/contact" : "/signin"} testId="button-request-underwriting-sticky" accent>{isAuthenticated ? "Discuss This Deal →" : "Log In for Full Details →"}</PrimaryLink>
      </div>
    </Layout>
  );
}
