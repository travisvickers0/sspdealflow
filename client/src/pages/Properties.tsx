import { Link } from "wouter";
import type { Property } from "@shared/schema";
import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow, LoadingState, PhotoPlaceholder, PrimaryLink, StatGrid } from "@/components/ssp";
import { DISCLAIMERS, PAGE_COPY, PIPELINE } from "@/content";
import { formatCompactMoney } from "@/lib/format";
import { useProperties } from "@/hooks/useProperties";
import { useAuth } from "@/hooks/useAuth";
import { marketplaceProfit } from "@/lib/marketplaceMetrics";

function normalizedStatus(status: string) {
  if (status === "AVAILABLE" || status === "needs_funding") return "OPEN";
  if (status === "committed") return "COMMITTED";
  if (status === "funded") return "FUNDED";
  if (status === "archived") return "SOLD";
  return status.toUpperCase();
}

function statusDot(status: string) {
  const normalized = normalizedStatus(status);
  if (normalized === "OPEN") return "bg-gain-dark";
  if (normalized === "SOLD") return "bg-warn";
  return "bg-info";
}

export function PropertyCard({ property, member = false }: { property: Property; member?: boolean }) {
  const status = normalizedStatus(property.status);
  const profit = marketplaceProfit(property);
  return (
    <Link
      href={`/properties/${property.slug ?? property.id}`}
      role="button"
      tabIndex={0}
      data-testid={`card-property-${property.id}`}
      className="card-hover overflow-hidden rounded-[var(--radius-card)] border border-hairline-dark bg-panel-raised"
    >
      <div className="relative">
        <PhotoPlaceholder label="Property photo" dark src={property.mainPhotoUrl} alt={property.address} />
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-white/12 bg-ink/70 px-2.5 py-1 backdrop-blur">
          <span className={`ssp-pulse size-1.5 rounded-full ${statusDot(property.status)}`} />
          <span className="text-[9px] font-bold uppercase tracking-[0.07em] text-white/80">{status}</span>
        </div>
      </div>
      <div className="p-[18px]">
        <h2 className="mb-1 truncate text-[15px] font-bold text-cream">{property.address}</h2>
        <p className="mb-4 text-xs text-dim-dark">{property.city}, {property.state} · Source on request</p>
        <div className="ssp-grid-dark grid-cols-3 rounded-[var(--radius-metric)] border-0">
          {[
            { label: member ? profit.label : "Proj. Profit", value: member ? (profit.value == null ? "Not provided" : formatCompactMoney(profit.value)) : (property.totalProjectProfit == null ? "On request" : formatCompactMoney(property.totalProjectProfit)), gain: (member ? profit.value ?? 0 : property.totalProjectProfit ?? 0) >= 0 },
            { label: "Capital", value: formatCompactMoney(property.estimatedEquity) },
            { label: "Target Hold", value: property.holdPeriodMonths ? `${property.holdPeriodMonths} mo` : "On request" },
          ].map((metric) => (
            <div key={metric.label} className="min-w-0 bg-panel-cell px-3 py-2.5">
              <div className={`mb-1 truncate font-mono text-[13px] font-medium leading-none ${metric.gain ? "text-gain-dark" : "text-cream"}`}>{metric.value}</div>
              <div className="text-[8px] font-semibold uppercase tracking-[0.09em] text-dim-dark">{metric.label}</div>
            </div>
          ))}
        </div>
        {member && <>
          <div className="mt-3 grid grid-cols-3 gap-3 text-cream">
            {[
              ["Purchase", property.purchasePrice],
              ["Renovation", property.rehabBudget],
              ["BPO Value", property.bpoValue],
              ["Investor Profit", property.investorProfit],
              ["Sponsor Profit", property.sponsorProfit],
            ].map(([label, value]) => <div key={String(label)}>
              <div className="font-mono text-[13px]">{value == null ? "Not provided" : formatCompactMoney(Number(value))}</div>
              <div className="mt-1 text-[8px] uppercase tracking-[0.09em] text-dim-dark">{label}</div>
            </div>)}
          </div>
          {profit.gross && <p className="mt-3 text-[10px] leading-relaxed text-dim-dark">Gross estimate: BPO minus purchase and renovation. Before financing, holding, selling costs, and partner splits; not net profit or an investor return.</p>}
        </>}
      </div>
    </Link>
  );
}

export default function Properties() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: properties = [], isLoading, error } = useProperties({ member: isAuthenticated, enabled: !authLoading });
  return (
    <Layout creamShell={false}>
      <section className="px-5 pb-24 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="ssp-container">
          <Eyebrow dark>Deal Marketplace</Eyebrow>
          <div className="mb-10 grid items-end gap-10 lg:grid-cols-2 lg:gap-14">
            <h1 className="ssp-h1 text-cream">Live deals,<br />one partner <Accent>each.</Accent></h1>
            <p className="text-base leading-[1.75] text-muted-dark">{PAGE_COPY.properties.lede}</p>
          </div>
          <StatGrid items={PIPELINE} dark columns="grid-cols-2 md:grid-cols-5" />

          {isLoading || authLoading ? <LoadingState dark /> : error ? <p role="alert" className="mt-11 text-muted-dark">Unable to load marketplace details. Please refresh or sign in again.</p> : properties.length ? (
            <div className="mt-11 grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
              {properties.map((property) => <PropertyCard key={property.id} property={property} member={isAuthenticated} />)}
            </div>
          ) : (
            <div className="mt-11 rounded-[var(--radius-card)] border border-hairline-dark px-6 py-16 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-dim-dark">No public inventory is available today.</p>
            </div>
          )}

          {!isAuthenticated && <div className="mt-9 flex flex-wrap items-center justify-between gap-8 rounded-[var(--radius-card)] border border-hairline-dark p-6 sm:p-8">
            <div className="max-w-[640px]">
              <h2 className="mb-2 text-[17px] font-bold text-cream">Full underwriting is gated.</h2>
              <p className="text-sm leading-[1.7] text-muted-dark">{PAGE_COPY.properties.gate}</p>
            </div>
            <PrimaryLink href="/signin" testId="button-request-access-market" accent>Member Log In →</PrimaryLink>
          </div>}
          <Disclaimer dark className="mt-5">{DISCLAIMERS.inventory}</Disclaimer>
        </div>
      </section>
    </Layout>
  );
}
