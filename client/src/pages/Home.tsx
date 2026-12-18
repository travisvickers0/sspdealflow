import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { Layout } from "@/components/Layout";
import { StateMap } from "@/components/home/StateMap";
import { DEV_PROJECTS } from "@/content-home-original";
import rawDeals from "@/data/platform-deals.json";
import { LIFETIME_RECORD } from "@/data/homepage";
import { PLATFORM, PLATFORM_AS_OF } from "@/data/platform-stats";
import { YEARLY_RECORD, type PlatformDeal } from "@/data/track-record";
import { useAuth } from "@/hooks/useAuth";
import { useProperties } from "@/hooks/useProperties";
import { formatCompactMoney, formatTapeDate, formatTapeMoney } from "@/lib/format";

const deals = rawDeals as PlatformDeal[];

const HERO_PHOTOS = [
  { src: "/assets/home/renovated-blue-house.webp", alt: "A renovated SSP home with a navy exterior and yellow front door", label: "Residential renovation" },
  { src: "/assets/development-townhouses.jpg", alt: "SSP townhome development in Sevier County, Tennessee", label: "Ground-up development" },
  { src: "/assets/baskin-creek.jpg", alt: "Finished living room at Baskin Creek Townhomes", label: "Finished interiors" },
] as const;

// The worked example in "Inside a flip". Picked from the tape by id so its figures
// always match the track record.
const EXAMPLE_DEAL_ID = 106;

const FAQ = [
  {
    q: "What can I review before committing?",
    a: "Verified accredited investors can review the property address, purchase price, renovation scope, budget, comparable sales and projected timeline.",
  },
  {
    q: "Where does my money go?",
    a: "The joint venture agreement names the home and your contribution. Funds go to the closing attorney for that acquisition.",
  },
  {
    q: "How do I follow the renovation?",
    a: "SSP coordinates contractors and provides photo updates through listing. You can contact the team directly with questions about the work.",
  },
  {
    q: "What if a project loses money?",
    a: "Repairs can cost more than expected, and a home may sell below its total cost. You can lose capital. Review the loss provisions in the specific agreement before committing.",
  },
] as const;

const STEPS = [
  { title: "Choose a home", body: "Review the purchase price, repair budget, comparable sales and expected timeline for each property." },
  { title: "Partner with SSP", body: "We invest alongside you in the property you select. Our team oversees the purchase, contractors and listing." },
  { title: "Share the result", body: "After resale, we account for project costs and split any net profit equally. Costs can rise and a sale can result in a loss." },
] as const;

const PARTNERS = [
  {
    name: "Dustin Cole",
    role: "Founder & Owner",
    photo: "/assets/leadership/dustin-cole.jpg",
    body: "Dustin sets acquisition strategy, manages capital relationships and signs company transactions.",
  },
  {
    name: "Travis Vickers",
    role: "Managing Partner, Operations",
    photo: "/assets/leadership/travis-vickers.jpg",
    body: "Travis leads day-to-day operations, underwriting analysis and the platform that tracks each property.",
  },
] as const;

/* ---------- small building blocks ---------- */

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`mb-5 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] ${dark ? "text-white/85" : "text-[#0d0c0b]/80"}`}>
      <span className="size-[7px] rounded-full bg-[#e8432d] shadow-[0_0_0_4px_rgba(232,67,45,0.18)]" />
      {children}
    </div>
  );
}

/** Italic serif accent. Used on the hero and three key sections only. */
function Accent({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <em className={`font-serif font-normal italic tracking-[-0.02em] ${dark ? "text-[#ff5945]" : "text-[#d63621]"}`}>{children}</em>;
}

const H2 = "m-0 text-[clamp(38px,4.6vw,72px)] font-semibold leading-[1.02] tracking-[-0.045em]";
const WRAP = "mx-auto w-[min(92%,1260px)]";

function PillLink({ href, children, variant }: { href: string; children: React.ReactNode; variant: "red" | "dark" | "light" | "ghost" }) {
  const styles = {
    red: "bg-[#e8432d] text-white hover:bg-[#c9341f]",
    dark: "bg-[#0d0c0b] text-white hover:bg-[#e8432d]",
    light: "bg-white text-[#0d0c0b] hover:bg-[#e8432d] hover:text-white",
    ghost: "border border-white/35 bg-black/20 text-white backdrop-blur hover:border-white",
  }[variant];
  return (
    <Link href={href} className={`inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap rounded-full px-[22px] text-sm font-semibold transition-colors ${styles}`}>
      {children}
    </Link>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const [index, setIndex] = useState(0);
  const photo = HERO_PHOTOS[index];
  const stats = [
    { value: String(LIFETIME_RECORD.exits), label: "Completed sales" },
    { value: formatCompactMoney(LIFETIME_RECORD.profitToSSP), label: "Profit to SSP" },
    {
      value: (
        <>
          {YEARLY_RECORD.filter((y) => y.profit > 0).length}
          <span className="text-[#e8432d]">/</span>
          {YEARLY_RECORD.length}
        </>
      ),
      label: "Profitable years",
    },
    { value: String(YEARLY_RECORD[0].year), label: "Established" },
  ];

  return (
    <section className="relative -mt-[84px] overflow-hidden bg-[#0a0a0a] text-white">
      <img key={photo.src} src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover object-[60%_center] motion-safe:animate-[fade-in_600ms_ease-out]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.9),rgba(0,0,0,0.55)_45%,rgba(0,0,0,0.1)_85%),linear-gradient(0deg,#0a0a0a,transparent_40%)] max-md:bg-[linear-gradient(0deg,#0a0a0a_8%,rgba(0,0,0,0.75)_50%,rgba(0,0,0,0.15)_92%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
      <div className={`${WRAP} relative pb-4 pt-[200px] max-md:pt-[300px]`}>
        <Eyebrow dark>Southern Specialty Properties</Eyebrow>
        <h1 className="m-0 max-w-[900px] text-[clamp(44px,7vw,104px)] font-semibold leading-[0.95] tracking-[-0.055em]">
          Real estate investing.
          <br />
          <em className="font-serif font-normal italic tracking-[-0.03em]">One home at a time</em>
          <span className="text-[#e8432d]">.</span>
        </h1>
        <p className="mb-9 mt-7 max-w-[510px] text-[17px] leading-[1.65] text-white/90">
          Choose a foreclosure to invest in alongside SSP. We manage the renovation and resale. We split any net profit 50/50.
        </p>
        <div className="flex flex-wrap gap-3">
          <PillLink href="/properties" variant="red">Explore Deals ↗</PillLink>
          <PillLink href="/track-record" variant="ghost">Track Record →</PillLink>
        </div>

        <div className="mt-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 font-mono text-[11px] text-white/60 max-sm:hidden">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className="relative h-px w-28 bg-white/25">
              <span className="absolute inset-y-0 left-0 bg-[#e8432d] transition-all" style={{ width: `${((index + 1) / HERO_PHOTOS.length) * 100}%` }} />
            </span>
            <span>{String(HERO_PHOTOS.length).padStart(2, "0")}</span>
            <span className="font-sans text-[13px] font-medium text-white">{photo.label}</span>
          </div>
          <div className="flex gap-2">
            {HERO_PHOTOS.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Show photo: ${p.label}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`h-10 w-14 shrink-0 overflow-hidden sm:h-12 sm:w-[72px] rounded-[8px] border-2 transition-colors ${i === index ? "border-white" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <img src={p.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-4 border-y border-white/15 py-9 max-md:grid-cols-2 max-md:gap-y-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-[clamp(0px,3vw,48px)] first:pl-0 ${i ? "md:border-l md:border-white/15" : ""} max-md:odd:pl-0 max-md:even:border-l max-md:even:border-white/15 max-md:even:pl-5`}>
              <div className="text-[clamp(36px,4vw,56px)] font-semibold leading-none tracking-[-0.05em]">{s.value}</div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Geography() {
  return (
    <section className="bg-[#0a0a0a] pb-24 pt-24 text-white">
      <div className={WRAP}>
        <Eyebrow dark>Portfolio geography</Eyebrow>
        <h2 className={H2}>
          {PLATFORM.exits} sales across <Accent dark>{PLATFORM.states} states.</Accent>
        </h2>
        <p className="mb-12 mt-6 max-w-[640px] text-[17px] leading-[1.6] text-white/75">
          Choose a state to explore the closed deals we’ve tracked individually since September 2025.
        </p>
        <StateMap />
        <p className="mt-12 text-[13px] text-white/60">
          Map totals include losses. Dollar figures reflect net project results before investor splits. State markers represent regions, not individual addresses.
        </p>
      </div>
    </section>
  );
}

function Marketplace() {
  const { data: properties } = useProperties();
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const listings = useMemo(() => {
    const list = (properties || []).filter((p) => p.mainPhotoUrl || p.galleryPhotoUrls?.[0]);
    const byNewest = list.slice().sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime());
    const isOpen = (s: string) => s === "needs_funding" || s === "AVAILABLE" || s === "committed";
    const open = byNewest.filter((p) => isOpen(p.status));
    const rest = byNewest.filter((p) => !isOpen(p.status) && p.status !== "SOLD" && p.status !== "archived");
    return [...open, ...rest].slice(0, 3);
  }, [properties]);

  // Real listings only. If none are loaded, the section stays out of the page.
  if (!listings.length) return null;

  return (
    <section className="bg-[#f4f4f4] py-24 text-[#0d0c0b]">
      <div className={WRAP}>
        <Eyebrow>Marketplace</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={H2}>Inside the marketplace.</h2>
            <p className="mt-5 max-w-[600px] text-[16px] leading-[1.6] text-[#0d0c0b]/70">
              Current SSP deals. Verified investors can open each one for the budget, comparable sales and timeline.
            </p>
          </div>
          <PillLink href="/properties" variant="dark">Explore marketplace ↗</PillLink>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {listings.map((p) => {
            const open = p.status === "needs_funding" || p.status === "AVAILABLE" || p.status === "committed";
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setLocation(isAuthenticated ? `/properties/${p.slug || p.id}` : "/qualify")}
                className="group overflow-hidden rounded-[18px] border border-black/10 bg-white text-left transition-shadow hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-[1.6] overflow-hidden bg-[#e9e9e9]">
                  <img src={p.mainPhotoUrl || p.galleryPhotoUrls?.[0] || ""} alt={p.address} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#0d0c0b]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                    {open ? "Open" : "Funded"}
                  </span>
                </div>
                <div className="p-6">
                  <div className="text-[18px] font-semibold tracking-[-0.03em]">{p.city}, {p.state}</div>
                  <div className="mt-1 text-[15px] text-[#0d0c0b]/65">
                    {p.beds} beds · {p.baths} baths{p.squareFeet ? ` · ${p.squareFeet.toLocaleString("en-US")} sq ft` : ""}
                  </div>
                  <div className="mt-6 flex items-end justify-between border-t border-black/10 pt-5">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0d0c0b]/60">Purchase</div>
                      <div className="mt-1 text-[24px] font-semibold tracking-[-0.04em]">{formatTapeMoney(p.purchasePrice)}</div>
                    </div>
                    <span className="text-[#e8432d]">↗</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProfitableExits() {
  // Strongest first, so the list never opens on a $360 sale.
  const profitable = useMemo(() => deals.filter((d) => d.net > 0).sort((a, b) => b.net - a.net), []);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState(profitable[0]?.id);
  const perPage = 5;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return profitable;
    return profitable.filter((d) => `${d.address} ${d.city} ${d.st}`.toLowerCase().includes(q));
  }, [profitable, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice(page * perPage, page * perPage + perPage);
  const selected = deals.find((d) => d.id === selectedId) ?? profitable[0];

  return (
    <section className="bg-[#f4f4f4] pb-20 pt-8 text-[#0d0c0b]">
      <div className={`${WRAP} border-t border-black/10 pt-20`}>
        <Eyebrow>Closed sales · {PLATFORM_AS_OF}</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={H2}>Profitable exits.</h2>
            <p className="mt-5 max-w-[640px] text-[16px] leading-[1.6] text-[#0d0c0b]/70">
              {profitable.length} of the {PLATFORM.exits} deals we’ve closed since September 2025 made money. The full record of {LIFETIME_RECORD.exits} sales since 2015 includes every loss.
            </p>
          </div>
          <PillLink href="/track-record" variant="dark">View full track record ↗</PillLink>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0 rounded-[22px] border border-black/10 bg-white p-6 shadow-[0_12px_44px_rgba(0,0,0,0.03)]">
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="City, state or address"
              aria-label="Search profitable sales"
              className="mb-2 w-full rounded-[10px] border border-black/15 bg-[#fafafa] px-4 py-3 text-sm outline-none focus:border-[#e8432d]"
            />
            {shown.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                aria-pressed={d.id === selected.id}
                className={`flex w-full items-center gap-4 rounded-[10px] px-3 py-3.5 text-left transition-colors ${d.id === selected.id ? "bg-[#fff1ee] shadow-[inset_3px_0_#e8432d]" : "hover:bg-[#f7f7f7]"}`}
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-[10px] border font-mono text-sm ${d.id === selected.id ? "border-[#0d0c0b] bg-[#0d0c0b] text-white" : "border-black/15"}`}>{d.st}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{d.city}</span>
                  <span className="block truncate font-mono text-[11px] uppercase tracking-[0.12em] text-[#0d0c0b]/60">{d.address}</span>
                </span>
                <span className="text-right">
                  <span className="block font-semibold">{formatTapeMoney(d.net)}</span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#0d0c0b]/60">Net profit</span>
                </span>
              </button>
            ))}
            {!shown.length ? <p className="px-3 py-6 text-sm text-[#0d0c0b]/60">No profitable sales match that search.</p> : null}
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0d0c0b]/60">
                {filtered.length ? `${page * perPage + 1}–${Math.min(filtered.length, (page + 1) * perPage)} of ${filtered.length}` : "0 of 0"}
              </span>
              <div className="flex gap-2">
                <button type="button" aria-label="Previous" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="grid size-10 place-items-center rounded-[10px] border border-black/15 disabled:opacity-30">←</button>
                <button type="button" aria-label="Next" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)} className="grid size-10 place-items-center rounded-[10px] border border-black/15 disabled:opacity-30">→</button>
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-[22px] bg-[#0a0a0a] p-6 text-white sm:p-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
              <span className="size-[7px] rounded-full bg-[#e8432d]" />
              Sold · {formatTapeDate(selected.sold)}
            </div>
            <h3 className="mb-1 mt-4 text-[clamp(26px,2.4vw,34px)] font-semibold tracking-[-0.04em]">{selected.address}</h3>
            <p className="text-sm text-white/65">{selected.city}, {selected.st} · {selected.source}</p>
            <dl className="mt-6">
              {[
                ["Purchase price", formatTapeMoney(selected.buy)],
                ["All-in cost", formatTapeMoney(selected.allIn)],
                ["Sale price", formatTapeMoney(selected.sale)],
                ["Holding period", `${selected.days} days`],
                ["Financing", selected.capital],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-white/12 py-3 text-[15px]">
                  <dt className="text-white/75">{k}</dt>
                  <dd className="m-0 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">Net project profit</div>
            <div className="mt-1 text-[clamp(38px,3.6vw,52px)] font-semibold tracking-[-0.05em]">{formatTapeMoney(selected.net)}</div>
          </div>
        </div>
        <p className="mt-5 text-[13px] text-[#0d0c0b]/60">
          These sales are a subset of SSP’s lifetime record. Project profit differs from investor returns. Past results do not guarantee future performance.
        </p>
      </div>
    </section>
  );
}

function InsideAFlip() {
  const deal = deals.find((d) => d.id === EXAMPLE_DEAL_ID);
  const [price, setPrice] = useState(deal?.sale ?? 0);
  if (!deal) return null;
  const extra = deal.allIn - deal.buy;
  const net = price - deal.allIn;
  const min = Math.floor((deal.allIn * 0.87) / 5000) * 5000;
  const max = Math.ceil((deal.sale * 1.12) / 5000) * 5000;

  return (
    <section className="bg-[#f4f4f4] pb-28 pt-8 text-[#0d0c0b]">
      <div className={`${WRAP} grid gap-12 border-t border-black/10 pt-20 lg:grid-cols-[1fr_1fr] lg:gap-[7%]`}>
        <div>
          <Eyebrow>Inside a flip · {deal.city}, {deal.st}</Eyebrow>
          <h2 className={H2}>
            {deal.days} days from
            <br />
            <Accent>purchase to sale.</Accent>
          </h2>
          <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-[#0d0c0b]/70">
            Here’s how the numbers worked at {deal.address}. Change the resale price to see where this project would have broken even.
          </p>
          <ol className="mt-9 border-l border-black/15 pl-7">
            {[
              [`${formatTapeDate(deal.bought)} · Acquisition`, `Purchased for ${formatTapeMoney(deal.buy)}`, `SSP bought the ${deal.source} using ${deal.capital.toLowerCase().replace("lender-financed", "lender financing")}.`],
              ["Ownership & sale costs", `${formatTapeMoney(extra)} beyond the purchase price`, `Recorded costs brought the break-even price to ${formatTapeMoney(deal.allIn)}.`],
              [`${formatTapeDate(deal.sold)} · Resale`, `Closed at ${formatTapeMoney(deal.sale)}`, `The sale produced ${formatTapeMoney(deal.net)} in net project profit.`],
            ].map(([meta, title, body]) => (
              <li key={meta} className="relative mb-8 list-none last:mb-0">
                <span className="absolute -left-[33px] top-1 size-[9px] rounded-full bg-[#e8432d]" />
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0d0c0b]/70">{meta}</div>
                <div className="mt-1.5 text-[19px] font-semibold tracking-[-0.03em]">{title}</div>
                <p className="mt-1 text-[15px] text-[#0d0c0b]/70">{body}</p>
              </li>
            ))}
          </ol>
          <Link href="/track-record" className="mt-8 inline-block border-b border-[#0d0c0b] text-sm font-semibold hover:border-[#e8432d] hover:text-[#d63621]">
            See it on the track record ↗
          </Link>
        </div>

        <div className="self-start rounded-[22px] bg-white p-[clamp(24px,3vw,44px)] shadow-[0_12px_44px_rgba(0,0,0,0.04)]">
          <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#0d0c0b]/70">
            <span>{deal.city}, {deal.st} · {deal.source}</span>
            <button type="button" onClick={() => setPrice(deal.sale)} className="normal-case tracking-normal underline">Reset</button>
          </div>
          <h3 className="mt-3 text-[clamp(24px,2.2vw,30px)] font-semibold tracking-[-0.04em]">{deal.address}</h3>
          <p className="text-sm text-[#0d0c0b]/65">Sold {formatTapeDate(deal.sold)}</p>
          <dl className="mt-6">
            {[
              ["Purchase price", formatTapeMoney(deal.buy)],
              ["Additional costs", formatTapeMoney(extra)],
              ["Total cost", formatTapeMoney(deal.allIn)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-black/10 py-3.5">
                <dt>{k}</dt>
                <dd className="m-0 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex justify-between">
            <label htmlFor="flip-price">{price === deal.sale ? "Actual sale price" : "Sale price"}</label>
            <output htmlFor="flip-price" className="font-semibold">{formatTapeMoney(price)}</output>
          </div>
          <input
            id="flip-price"
            type="range"
            min={min}
            max={max}
            step={250}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="mt-4 w-full accent-[#e8432d]"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-[#0d0c0b]/60">
            <span>{formatTapeMoney(min)}</span>
            <span>{formatTapeMoney(max)}</span>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0d0c0b]/70">Net project {net < 0 ? "loss" : "profit"}</span>
            <span className={`text-[clamp(34px,3.4vw,46px)] font-semibold tracking-[-0.05em] ${net < 0 ? "text-[#d63621]" : ""}`}>{formatTapeMoney(net)}</span>
          </div>
          <p className="mt-4 text-[13px] leading-[1.6] text-[#0d0c0b]/65">
            Move the slider to change the sale price while keeping costs fixed. This shows the project result before any investor split.
          </p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-[#0a0a0a] pt-28 text-white">
      <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-[7%]`}>
        <img
          src="/assets/home/renovated-craftsman.webp"
          alt="A renovated SSP home with a covered front porch"
          className="aspect-[1.18] w-full rounded-[18px] border border-white/10 object-cover object-[center_35%]"
        />
        <div>
          <Eyebrow dark>Accredited investors only</Eyebrow>
          <h2 className={H2}>How it works.</h2>
          <div className="mt-8 border-t border-white/15">
            {STEPS.map((step, i) => (
              <details key={step.title} open={i === 0} name="steps" className="group border-b border-white/15">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-5 text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-[11px] text-[#ff5945]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{step.title}</span>
                  <span className="text-[#ff5945] group-open:hidden">+</span>
                  <span className="hidden text-[#ff5945] group-open:inline">−</span>
                </summary>
                <p className="mb-5 ml-[34px] mt-0 text-[16px] leading-[1.65] text-white/75">{step.body}</p>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <PillLink href="/qualify" variant="red">Request Investor Info ↗</PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Development() {
  return (
    <section className="bg-[#0a0a0a] pt-28 text-white">
      <div className={WRAP}>
        <Eyebrow dark>Sevier County, Tennessee</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={H2}>Built from the ground up.</h2>
            <p className="mt-6 max-w-[620px] text-[16px] leading-[1.6] text-white/75">
              Alongside renovations, SSP builds townhomes with a licensed general contractor. These projects are separate from our individual flip opportunities.
            </p>
          </div>
          <PillLink href="/development" variant="light">All developments ↗</PillLink>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DEV_PROJECTS.slice(0, 3).map((project, i) => (
            <figure key={project.name} className="m-0">
              {project.photo ? <img src={project.photo} alt={project.name} loading="lazy" className="aspect-[1.24] w-full rounded-[18px] object-cover" /> : null}
              <figcaption>
                <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">
                  {String(i + 1).padStart(2, "0")} / {project.addr}
                </div>
                <h3 className="mb-0 mt-2 text-[clamp(22px,2vw,30px)] font-semibold tracking-[-0.04em]">{project.name}</h3>
                <p className="mt-1 text-sm text-white/65">{project.status}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="bg-[#0a0a0a] pt-28 text-white">
      <div className={`${WRAP} grid gap-10 border-t border-white/12 pt-20 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-[4vw]`}>
        <div>
          <Eyebrow dark>Leadership</Eyebrow>
          <h2 className={H2}>Meet the partners.</h2>
          <p className="mb-7 mt-6 max-w-[430px] text-[16px] leading-[1.6] text-white/75">
            Our Georgia team oversees each acquisition, renovation and resale. Here’s who makes the purchase decisions and manages the work.
          </p>
          <PillLink href="/about" variant="light">About SSP ↗</PillLink>
        </div>
        {PARTNERS.map((p) => (
          <article key={p.name}>
            <img src={p.photo} alt={p.name} loading="lazy" className="aspect-[1.03] w-full rounded-[18px] object-cover object-[50%_25%]" />
            <h3 className="mb-0 mt-5 text-[clamp(22px,2vw,30px)] font-semibold tracking-[-0.04em]">{p.name}</h3>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">{p.role}</div>
            <p className="mt-4 max-w-[400px] text-[15px] leading-[1.6] text-white/75">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-[#0a0a0a] pt-28 text-white">
      <div className={`${WRAP} grid gap-10 border-t border-white/12 pt-20 lg:grid-cols-2 lg:gap-[7%]`}>
        <div>
          <Eyebrow dark>Investor questions</Eyebrow>
          <h2 className={H2}>Before you invest.</h2>
        </div>
        <div>
          {FAQ.map((item, i) => (
            <details key={item.q} open={i === 0} name="faq" className="group border-b border-white/15">
              <summary className="flex cursor-pointer list-none items-center gap-5 py-5 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
                <span className="flex-1">{item.q}</span>
                <span className="text-[#ff5945] group-open:hidden">+</span>
                <span className="hidden text-[#ff5945] group-open:inline">−</span>
              </summary>
              <p className="mb-5 mt-0 text-[16px] leading-[1.65] text-white/75">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="bg-[#0a0a0a] pb-24 pt-28 text-white">
      <div className={`${WRAP} flex flex-wrap items-center justify-between gap-8 rounded-[24px] bg-[#18181a] p-[clamp(28px,5vw,72px)]`}>
        <div>
          <Eyebrow dark>Accredited investors only</Eyebrow>
          <h2 className={H2}>
            Review an <Accent dark>open deal.</Accent>
          </h2>
          <p className="mt-5 text-[16px] text-white/75">Request the purchase price, repair budget and comparable sales for a property.</p>
        </div>
        <PillLink href="/qualify" variant="red">Request Investor Info ↗</PillLink>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout darkNav creamShell={false}>
      <Hero />
      <Geography />
      <Marketplace />
      <ProfitableExits />
      <InsideAFlip />
      <HowItWorks />
      <Development />
      <Partners />
      <Faq />
      <Closing />
    </Layout>
  );
}
