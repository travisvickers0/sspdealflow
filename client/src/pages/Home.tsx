import { Layout } from "@/components/Layout";
import { AccentPill, AccentWord, HairlinePill, PhotoSlot } from "@/components/marketing";
import {
  DEV_PROJECTS,
  HOME_STEPS,
  MATH_ROWS,
  PAST_PERFORMANCE,
  STATES,
  STATS,
  TRACK_RECORD_AS_OF,
} from "@/content-home-original";
import { useProperties } from "@/hooks/useProperties";
import { useAuth } from "@/hooks/useAuth";
import { formatCompactMoney } from "@/lib/format";
import { Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { getHomepageStates } from "@/data/homepage";

const normalizeStatus = (s: string) =>
  s === "needs_funding" || s === "committed" ? "AVAILABLE" : s === "funded" || s === "archived" ? "FUNDED" : s;

export default function Home() {
  const { data: properties, isLoading } = useProperties();
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const liveStates = getHomepageStates(properties || []);
  const tickerStates = (liveStates.length ? liveStates : STATES).map((s) => s.name);
  const stateCount = liveStates.length || STATS.states;
  const tickerLoop = [...tickerStates, ...tickerStates];

  const sortedProperties = (properties || []).slice().sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return dateB - dateA;
  });

  const openForFunding = sortedProperties.filter((p) => p.status === "needs_funding" || p.status === "AVAILABLE");
  // Hero picks the newest deal with a photo automatically. Among deals added in the
  // same newest batch (same day), prefer HERO_PREFERRED_SLUG if it's one of them.
  const HERO_PREFERRED_SLUG = "1634-road-5102-cleveland-tx";
  const newestWithPhoto = sortedProperties.find((p) => p.mainPhotoUrl);
  const newestDay = newestWithPhoto?.createdAt ? String(newestWithPhoto.createdAt).slice(0, 10) : null;
  const preferred = sortedProperties.find(
    (p) =>
      p.mainPhotoUrl &&
      p.slug === HERO_PREFERRED_SLUG &&
      p.createdAt &&
      String(p.createdAt).slice(0, 10) === newestDay,
  );
  const heroProperty = preferred ?? newestWithPhoto ?? sortedProperties[0];
  const featuredProperties = openForFunding.slice(0, 3);

  const goToProperty = (property: { slug?: string | null; id: string }) => {
    if (isAuthenticated) {
      setLocation(`/property/${property.slug || property.id}`);
    } else {
      setLocation("/qualify");
    }
  };

  const getPropertyImage = (property: { mainPhotoUrl?: string | null; galleryPhotoUrls?: string[] | null }) =>
    property?.mainPhotoUrl || property?.galleryPhotoUrls?.[0] || null;

  return (
    <Layout transparentNavDark creamShell>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
      <section className="px-5 sm:px-6 pt-6 pb-14 sm:pt-16 sm:pb-14">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <div className="mb-5 sm:mb-7">
              <AccentPill />
            </div>
            <h1
              className="font-bold tracking-[-0.03em] text-[#0d0c0b] m-0 mb-[22px]"
              style={{ fontSize: "clamp(60px,13vw,76px)", lineHeight: "0.9" }}
            >
              We are an
              <br />
              <AccentWord>operator,</AccentWord>
              <br />
              not a fund.
            </h1>
            <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] max-w-[520px] m-0 mb-8 text-pretty">
              Southern Specialty Properties acquires and renovates distressed homes across {stateCount} states.{" "}
              {STATS.dealsClosed} deals closed. Investors join one deal at a time, see every number, and split the profit
              50/50 at sale. No fees. No pooled capital.
            </p>
            <div className="flex gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => setLocation("/properties")}
                data-testid="button-view-open-deals"
                className="bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[14px] px-7 py-3.5 rounded-[12px] transition-colors"
              >
                View Open Deals →
              </button>
              <button
                type="button"
                onClick={() => setLocation("/how-it-works")}
                data-testid="button-how-it-works"
                className="bg-white text-[rgba(13,12,11,0.65)] font-medium text-[14px] px-6 py-3.5 rounded-[12px] border border-[rgba(13,12,11,0.10)] hover:border-[rgba(13,12,11,0.25)] hover:text-[#0d0c0b] transition-all"
              >
                How It Works
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div
              className="col-span-2 relative aspect-[16/10] rounded-[20px] overflow-hidden border border-[rgba(13,12,11,0.06)] cursor-pointer group bg-gradient-to-br from-[#e6e0d6] to-[#d5cec1]"
              role="button"
              tabIndex={0}
              onClick={() => heroProperty && goToProperty(heroProperty)}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && heroProperty) {
                  e.preventDefault();
                  goToProperty(heroProperty);
                }
              }}
            >
              {heroProperty && getPropertyImage(heroProperty) ? (
                <img
                  src={getPropertyImage(heroProperty)!}
                  alt={heroProperty.address}
                  className="w-full h-full object-cover object-[50%_40%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[rgba(13,12,11,0.3)]">
                    Property photo
                  </span>
                </div>
              )}
              <div className="absolute left-3.5 top-3.5 bg-[#e8432d] text-white text-[9px] font-bold tracking-[0.07em] uppercase px-2.5 py-1 rounded-[5px]">
                {heroProperty && normalizeStatus(heroProperty.status) === "AVAILABLE"
                  ? "Open · Needs Funding"
                  : "Open · Needs Funding"}
              </div>
            </div>
            <div
              className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
              data-testid="card-deals-closed"
            >
              <div
                className="font-mono font-medium leading-none tracking-[-0.02em] mb-1.5"
                style={{ fontSize: "clamp(34px,3.4vw,46px)" }}
                data-testid="text-deals-count"
              >
                {STATS.dealsClosed}
              </div>
              <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.3)]">
                Deals Closed
              </div>
            </div>
            <div className="bg-[#e8432d] rounded-[20px] p-5" data-testid="card-total-equity">
              <div
                className="font-mono font-medium text-white leading-none tracking-[-0.02em] mb-1.5"
                style={{ fontSize: "clamp(32px,3.2vw,44px)" }}
                data-testid="text-equity-amount"
              >
                {formatCompactMoney(STATS.profitRealized)}
              </div>
              <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(255,255,255,0.55)]">
                Profit Realized
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#0d0c0b] py-3.5 overflow-hidden flex items-center">
        <div className="flex-shrink-0 px-6 font-mono text-[9px] font-medium tracking-[0.14em] uppercase text-[rgba(255,255,255,0.25)] border-r border-[rgba(255,255,255,0.07)] mr-5 whitespace-nowrap">
          Active across
        </div>
        <div
          className="overflow-hidden flex-1"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          }}
        >
          <div className="flex items-center w-max" style={{ animation: "tape-scroll-h 52s linear infinite" }}>
            {tickerLoop.map((state, i) => (
              <span
                key={`${state}-${i}`}
                className="flex items-center gap-2 px-[22px] border-r border-[rgba(255,255,255,0.07)]"
              >
                <span className="w-1 h-1 bg-[#e8432d] rounded-full flex-shrink-0" />
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[rgba(255,255,255,0.5)]">
                  {state}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="px-6 py-14">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(13,12,11,0.10)] border border-[rgba(13,12,11,0.10)] rounded-[20px] overflow-hidden">
            {[
              { val: String(STATS.dealsClosed), label: "Deals Closed" },
              { val: formatCompactMoney(STATS.profitRealized), label: "Profit Realized" },
              { val: STATS.medianProfitDisplay, label: "Median Profit Per Deal" },
              { val: `${STATS.medianHoldDays}d`, label: "Median Hold" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#f7f4ef] px-6 py-7">
                <div
                  className="font-mono font-medium leading-none tracking-[-0.02em] mb-2"
                  style={{ fontSize: "clamp(32px,3.2vw,44px)" }}
                >
                  {stat.val}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.3)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between gap-6 flex-wrap mt-3.5">
            <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] m-0">
              Updated {TRACK_RECORD_AS_OF}
            </p>
            <p className="text-[12px] text-[rgba(13,12,11,0.42)] m-0 max-w-[620px] text-pretty">
              Unaudited. {PAST_PERFORMANCE}
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 pb-20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-16 items-center">
          <PhotoSlot aspect="4/3" label="Renovation photo" className="rounded-[20px]" />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-[18px]">Who We Are</p>
            <h2
              className="font-bold tracking-[-0.025em] leading-none m-0 mb-6"
              style={{ fontSize: "clamp(36px,4vw,50px)" }}
            >
              An operator, not
              <br />
              a <AccentWord>fund.</AccentWord>
            </h2>
            <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[18px] text-pretty">
              Southern Specialty Properties is a Georgia-based real estate operating company. We buy distressed
              single-family homes — overwhelmingly HUD-owned foreclosures, plus bank REO and auction product — renovate
              them, and resell them. Ninety percent of our closed deals started as HUD homes.
            </p>
            <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-8 text-pretty">
              We put our own capital into every deal. When we bring in an investor, it is on one named property with one
              set of numbers, not a pooled vehicle. We also build ground-up: four townhouse developments in Sevier
              County, Tennessee, with a licensed GC partner and institutional construction financing.
            </p>
            <HairlinePill href="/about" testId="link-about">
              About the company →
            </HairlinePill>
          </div>
        </div>
      </section>

      <section className="bg-[#ede9e1] px-6 py-20">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex items-end justify-between gap-6 mb-9 flex-wrap">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-3.5">Live Pipeline</p>
              <h2
                className="font-bold tracking-[-0.025em] leading-none m-0"
                style={{ fontSize: "clamp(36px,4vw,50px)" }}
              >
                Open deals
              </h2>
            </div>
            <HairlinePill href="/properties" testId="link-all-deals">
              View All →
            </HairlinePill>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-[#e8432d]" />
            </div>
          ) : featuredProperties.length === 0 ? (
            <div className="text-center py-12 text-[rgba(13,12,11,0.4)]">No open deals right now. Check back soon.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
              {featuredProperties.map((property) => {
                const img = getPropertyImage(property);
                return (
                  <div
                    key={property.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => goToProperty(property)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        goToProperty(property);
                      }
                    }}
                    className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] overflow-hidden cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,0,0,0.10)]"
                  >
                    <div className="relative aspect-[16/10] bg-gradient-to-br from-[#e6e0d6] to-[#d5cec1]">
                      {img ? (
                        <img src={img} alt={property.address} className="w-full h-full object-cover" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[rgba(13,12,11,0.3)]">
                            Photo
                          </span>
                        </div>
                      )}
                      <div className="absolute left-3 top-3 bg-[#e8432d] text-white text-[8px] font-bold tracking-[0.07em] uppercase px-2.5 py-1 rounded-[5px]">
                        Open · Needs Funding
                      </div>
                    </div>
                    <div className="p-[18px]">
                      <div className="text-[15px] font-bold mb-1">{property.address}</div>
                      <div className="text-[12px] text-[rgba(13,12,11,0.42)] mb-4">
                        {property.city}, {property.state}
                      </div>
                      <div className="grid grid-cols-3 gap-px bg-[rgba(13,12,11,0.07)] rounded-[10px] overflow-hidden">
                        <div className="bg-[#f7f4ef] px-3 py-2.5">
                          <div className="font-mono text-[14px] font-medium text-[#16a34a] leading-none mb-1">
                            {formatCompactMoney(property.estimatedEquity)}
                          </div>
                          <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
                            Proj. Profit
                          </div>
                        </div>
                        <div className="bg-[#f7f4ef] px-3 py-2.5">
                          <div className="font-mono text-[14px] font-medium leading-none mb-1">
                            {formatCompactMoney(property.rehabBudget || property.purchasePrice)}
                          </div>
                          <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
                            Capital
                          </div>
                        </div>
                        <div className="bg-[#f7f4ef] px-3 py-2.5">
                          <div className="font-mono text-[14px] font-medium leading-none mb-1">{STATS.avgHoldDays}d</div>
                          <div className="text-[8px] font-semibold tracking-[0.09em] uppercase text-[rgba(13,12,11,0.35)]">
                            Target Hold
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-[1360px] mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-3.5">How It Works</p>
          <h2
            className="font-bold tracking-[-0.025em] leading-none m-0 mb-11"
            style={{ fontSize: "clamp(36px,4vw,50px)" }}
          >
            Four steps, about ninety days.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(13,12,11,0.10)] border border-[rgba(13,12,11,0.10)] rounded-[20px] overflow-hidden">
            {HOME_STEPS.map((step) => (
              <div key={step.n} className="bg-[#f7f4ef] px-[26px] py-[30px]">
                <div className="font-mono text-[11px] tracking-[0.1em] text-[#e8432d] mb-[22px]">{step.n}</div>
                <div className="text-[19px] font-bold tracking-[-0.01em] mb-2.5">{step.title}</div>
                <div className="text-[14px] leading-[1.7] text-[rgba(13,12,11,0.62)] text-pretty">{step.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-[1360px] mx-auto bg-[#0f0e0d] rounded-[24px] px-8 py-14 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-3.5">The Math</p>
              <h2
                className="font-bold tracking-[-0.025em] leading-[1.02] text-[#f0ebe3] m-0 mb-5"
                style={{ fontSize: "clamp(32px,3.4vw,44px)" }}
              >
                One deal, start
                <br />
                to <AccentWord>finish.</AccentWord>
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#a89e91] m-0 mb-2 text-pretty">
                A closed HUD acquisition in Macon, Georgia. Purchased at auction, renovated in six weeks, sold to an
                owner-occupant. The investor funded the equity gap; a lender carried the rest.
              </p>
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6b6158] mt-[22px] mb-0">
                Representative closed deal · Sold Mar 2026
              </p>
            </div>
            <div className="border border-[#2a2724] rounded-[20px] overflow-hidden">
              {MATH_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-5 px-6 py-4 border-b border-[#2a2724] last:border-b-0"
                  style={{ background: row.tone === "accent" ? "rgba(232,67,45,0.10)" : "transparent" }}
                >
                  <span
                    className={`text-[13px] font-medium ${
                      row.tone === "strong" || row.tone === "accent" || row.tone === "green"
                        ? "text-[#f0ebe3]"
                        : "text-[#a89e91]"
                    }`}
                  >
                    {row.label}
                  </span>
                  <span
                    className={`font-mono text-[15px] font-medium tracking-[-0.02em] ${
                      row.tone === "green"
                        ? "text-[#22c55e]"
                        : row.tone === "accent"
                          ? "text-[#e8432d]"
                          : "text-[#f0ebe3]"
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ede9e1] px-6 py-20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-3.5">Development Arm</p>
            <h2
              className="font-bold tracking-[-0.025em] leading-[1.02] m-0 mb-5"
              style={{ fontSize: "clamp(32px,3.4vw,44px)" }}
            >
              We also build from the ground up.
            </h2>
            <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[26px] text-pretty">
              Four townhouse developments in the Gatlinburg and Sevier County market, built with a licensed general
              contractor and financed through institutional construction facilities. This line is not an offering. It is
              here because construction competence is what makes a renovation schedule credible.
            </p>
            <HairlinePill href="/development" testId="link-development">
              See the projects →
            </HairlinePill>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="aspect-[3/4] rounded-[16px] overflow-hidden border border-[rgba(13,12,11,0.06)]">
              <img
                src={DEV_PROJECTS[0].photo}
                alt="Baskin Creek Townhomes — Gatlinburg, TN"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-[16px] overflow-hidden border border-[rgba(13,12,11,0.06)]">
              <img
                src={DEV_PROJECTS[1].photo}
                alt="812 Powder Mill — townhouse development in construction, Sevier County, TN"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-[16px] overflow-hidden border border-[rgba(13,12,11,0.06)]">
              <img
                src={DEV_PROJECTS[2].photo}
                alt="Franklin Ridge at the Glades — foundation pour, Sevier County, TN"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-[820px] mx-auto text-center">
          <h2
            className="font-bold tracking-[-0.03em] leading-[0.98] m-0 mb-[22px]"
            style={{ fontSize: "clamp(38px,4.4vw,56px)" }}
          >
            See the numbers
            <br />
            before you <AccentWord>commit.</AccentWord>
          </h2>
          <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[30px] text-pretty">
            Verified accredited investors get full underwriting on every open deal: purchase price, rehab scope and
            budget, comparable sales, timeline, and the exit math. Request access and we respond within one business day.
          </p>
          <button
            type="button"
            onClick={() => setLocation("/qualify")}
            data-testid="button-request-access-footer"
            className="bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[14px] px-[30px] py-[15px] rounded-[12px] transition-colors"
          >
            Request Access →
          </button>
          <p className="text-[12px] text-[rgba(13,12,11,0.42)] mt-[26px] mb-0">
            Accredited investors only. Past results are not indicative of future performance.
          </p>
        </div>
      </section>
      </div>
    </Layout>
  );
}
