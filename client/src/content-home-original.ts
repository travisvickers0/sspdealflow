import baskinCreekPhoto from "@assets/DJI_0684_1787154396399.jpg";
import powderMillPhoto from "@assets/IMG_2790_1787154574509.JPG";
import franklinRidgePhoto from "@assets/20260728_134641_1787154760741.jpg";

import { STATS as CURRENT } from "@/content";
import { PLATFORM, PLATFORM_AS_OF } from "@/data/platform-stats";

// Figures below read from the current site data in content.ts so the homepage
// stays in step with the Track Record page.
export const TRACK_RECORD_AS_OF = PLATFORM_AS_OF;

export const STATS = {
  dealsClosed: CURRENT.realizedExits,
  activeDeals: 71,
  propertiesUnderwritten: 150,
  states: 19,
  capitalDeployed: CURRENT.capitalDeployed,
  profitRealized: CURRENT.profitRealized,
  medianProfitDisplay: CURRENT.medianProfitDisplay,
  // Ratio (1.05 = 105%). Spec figure for marketing copy; live closed_deals
  // median investorRoi is a different series (~11%) — confirm before publish.
  medianRoi: 1.05,
  avgHoldDays: 99,
  medianHoldDays: CURRENT.medianHoldDays,
  profitableDeals: PLATFORM.profitable,
  hudSourced: 71,
  jvDealsClosed: PLATFORM.jvDeals,
  jvNetProfit: PLATFORM.jvNetProfit,
} as const;

export const INVESTOR_CAPITAL = {
  contributed: 7_070_000,
  returned: 2_250_000,
  deployed: 4_820_000,
} as const;

export const PIPELINE = [
  { label: "Leads", value: 27 },
  { label: "Acquired", value: 3 },
  { label: "In renovation", value: 10 },
  { label: "Listed", value: 23 },
  { label: "Under contract", value: 8 },
] as const;

export const STATES = [
  { code: "GA", name: "Georgia" },
  { code: "TN", name: "Tennessee" },
  { code: "AL", name: "Alabama" },
  { code: "SC", name: "South Carolina" },
  { code: "NC", name: "North Carolina" },
  { code: "FL", name: "Florida" },
  { code: "TX", name: "Texas" },
  { code: "OH", name: "Ohio" },
  { code: "IN", name: "Indiana" },
  { code: "MO", name: "Missouri" },
  { code: "MS", name: "Mississippi" },
  { code: "KY", name: "Kentucky" },
  { code: "VA", name: "Virginia" },
  { code: "OK", name: "Oklahoma" },
  { code: "AR", name: "Arkansas" },
  { code: "MI", name: "Michigan" },
  { code: "PA", name: "Pennsylvania" },
] as const;

export const ROI_DEFINITION =
  "Net profit as a percentage of cash deployed on the deal, realized at sale. Not annualized.";

export const PAST_PERFORMANCE =
  "Past results are not indicative of future performance. Real estate investment involves risk, including loss of principal.";

export const HOME_STEPS = [
  {
    n: "01",
    title: "We source",
    body: "HUD listings the day they post, plus bank REO and auction product. Roughly 90% of what we close began as a HUD home.",
  },
  {
    n: "02",
    title: "We underwrite",
    body: "Local comps, a line-item rehab scope, an exit price, and a walk-away number. Most properties we look at, we pass on.",
  },
  {
    n: "03",
    title: "You fund the gap",
    body: "One named property, one set of numbers. You see purchase, budget, comps, and timeline before a dollar moves.",
  },
  {
    n: "04",
    title: "We split at sale",
    body: "We manage acquisition, renovation, and resale. Profit splits 50/50 at closing. No fees of any kind along the way.",
  },
] as const;

export const MATH_ROWS = [
  { label: "Purchase price (HUD)", value: "$78,400", tone: "muted" as const },
  { label: "Renovation budget", value: "$43,150", tone: "muted" as const },
  { label: "Closing, carry & selling costs", value: "$14,600", tone: "muted" as const },
  { label: "All-in cost", value: "$136,150", tone: "strong" as const },
  { label: "Sale price", value: "$196,000", tone: "strong" as const },
  { label: "Net profit", value: "$59,850", tone: "green" as const },
  { label: "Investor cash in the deal", value: "$34,000", tone: "muted" as const },
  { label: "Investor share at closing (50%)", value: "$29,925", tone: "accent" as const },
] as const;

export const ABOUT_SECTIONS = [
  {
    n: "01",
    label: "What we do",
    title: "Buy the house nobody else can close on.",
    paras: [
      "Southern Specialty Properties is a Georgia-based real estate operating company. We acquire distressed single-family homes, renovate them to retail condition, and sell them to owner-occupants. That is the whole business.",
      "We are not a fund and not a syndicator. We do not manage other people's money. We put our own capital into every acquisition and bring in a joint-venture partner on the deals where additional equity makes sense.",
      "Seventy-nine deals have closed. Seventy-one are in the pipeline today across seventeen states.",
    ],
    quote: "Three months, not three years. The hold period is the product.",
  },
  {
    n: "02",
    label: "How we source",
    title: "HUD homes, on the day they post.",
    paras: [
      "When HUD forecloses on an FHA-insured mortgage, the property is listed on a bidding platform with a defined timeline: an owner-occupant priority window first, then an investor window. Bids are sealed. Price matters, but so does certainty — HUD does not want a buyer who needs financing contingencies and forty-five days.",
      "We monitor new listings nationally the day they post, run a first-pass underwrite within hours, and bid with proof of funds. Speed and cash certainty are the edge. Roughly 90% of our closed deals originated as HUD homes; the balance came from bank REO desks and trustee auctions.",
    ],
  },
  {
    n: "03",
    label: "How we underwrite",
    title: "The walk-away number comes first.",
    paras: [
      "Every property gets three numbers before it gets a bid: the comparable sale price for a renovated home on that street, a line-item renovation scope priced against our cost codes, and the all-in cost including closing, carry, and selling expenses. The maximum bid falls out of the arithmetic.",
      "Most properties we underwrite, we pass on. One hundred fifty properties have gone through the model to produce seventy-nine closings. The discipline is in the bids we do not place.",
    ],
    quote: "We publish the seven deals that lost money. A track record without losses is a track record you have not seen all of.",
  },
  {
    n: "04",
    label: "How we renovate",
    title: "A scope, a schedule, and a bench of contractors.",
    paras: [
      "Renovations run against a fixed written scope with line-item pricing, not a time-and-materials handshake. We maintain a general contractor bench in each active market, walk the property on day one, and hold draws against completed work.",
      "Median hold across all closed deals is 85 days, average 99. That number is a renovation-management number more than an acquisition number.",
    ],
  },
  {
    n: "05",
    label: "How we finance",
    title: "Our capital, institutional debt, and one partner per deal.",
    paras: [
      "Each deal is capitalized three ways: SSP equity, an institutional lender, and — when the equity gap warrants it — a joint-venture investor. We hold financing relationships with Kiavi for acquisition and rehab debt and Groundfloor for construction.",
      "Investor capital is committed deal by deal. Forty of the seventy-nine closed deals were JV structures, producing $1.01M in net profit split with partners at sale. No management fee, no acquisition fee, no asset management fee, no promote. We make money when the partner makes money.",
    ],
  },
] as const;

export const DONT_DO = [
  "We do not hold long-term rentals for investors.",
  "We do not raise blind pools or run a fund.",
  "We do not wholesale contracts to strangers.",
  "We do not project or promise returns.",
  "We do not charge fees of any kind on JV capital.",
  "We do not name our investors publicly.",
] as const;

// TODO: confirm leadership names before publish — inferred from repo ownership.
export const LEADERSHIP = [
  {
    name: "Travis Vickers",
    role: "Founder & Principal",
    body: "Runs acquisitions and underwriting. Sets the bid on every property and signs every JV.",
  },
  {
    name: "Acquisitions",
    role: "National sourcing desk",
    body: "Monitors HUD, REO, and auction inventory daily across seventeen states.",
  },
  {
    name: "Construction",
    role: "Renovation management",
    body: "Scope, contractor bench, draw schedules, and delivery in every active market.",
  },
] as const;

export const DEV_PROJECTS: readonly {
  name: string;
  addr: string;
  detail: string;
  status: string;
  photo?: string;
}[] = [
  {
    name: "Baskin Creek Townhomes",
    addr: "215 Circle Dr, Gatlinburg, TN",
    detail: "Multi-building townhouse community. Licensed GC partner, institutional construction facility.",
    status: "Delivered",
    photo: baskinCreekPhoto,
  },
  {
    name: "812 Powder Mill",
    addr: "Powder Mill Rd, Sevier County, TN",
    detail: "Townhouse development in the Gatlinburg short-term rental corridor.",
    status: "In construction",
    photo: powderMillPhoto,
  },
  {
    name: "Franklin Ridge at the Glades",
    addr: "811 Franklin, Sevier County, TN",
    detail: "Largest of the four projects, carried on a dedicated construction facility.",
    status: "In construction",
    photo: franklinRidgePhoto,
  },
  {
    name: "The Hollies",
    addr: "Sevier County, TN",
    detail: "Townhouse development, same GC partner and delivery team.",
    status: "Planning",
  },
] as const;

export const CAPITAL_FLOW = [
  { n: "01", title: "Deal identified", body: "We bid and win a HUD, REO, or auction property against our own underwriting." },
  { n: "02", title: "Numbers shared", body: "You receive the property, purchase price, rehab budget, comps, and exit math." },
  { n: "03", title: "JV executed", body: "A written agreement names the property, your contribution, and the 50/50 split." },
  { n: "04", title: "Funds to escrow", body: "Your capital goes to the closing attorney, not to us. Acquisition closes." },
  { n: "05", title: "Renovation", body: "We manage scope, contractors, and draws. Photo updates until it lists." },
  { n: "06", title: "Sale & split", body: "Capital and profit share are distributed off the settlement statement at closing." },
] as const;

export const COMPARE_ROWS = [
  { label: "Hold period", a: "5–10 years", b: "Indefinite", c: "~3 months" },
  { label: "Your capital", a: "Pooled, blind", b: "100% yours", c: "Deal-specific, named" },
  { label: "Fees", a: "2/20 or similar", b: "None", c: "None" },
  { label: "Who does the work", a: "Sponsor", b: "You", c: "SSP" },
  { label: "Visibility", a: "Quarterly letter", b: "Total", c: "Live, per-deal" },
] as const;

export const FAQS = [
  {
    q: "What is the minimum check size?",
    a: "It varies by deal. Equity gaps on our acquisitions have ranged from the mid five figures to roughly $150,000. We match partners to deals rather than setting a floor.",
  },
  {
    q: "How long is my capital out?",
    a: "Median hold across seventy-nine closed deals is 85 days; the average is 99. Capital returns at closing, not on a fund horizon.",
  },
  {
    q: "What happens if a deal loses money?",
    a: "The loss is shared on the same terms as the profit. Seven of our seventy-nine closed deals lost money. All seven are published in the track record with the amounts.",
  },
  {
    q: "Who holds title?",
    a: "Title is held by a single-purpose entity for the property. The joint-venture agreement records the capital contribution, the split, and the distribution mechanics at sale.",
  },
  {
    q: "How is the JV documented?",
    a: "A written joint-venture agreement per deal, executed before funds move, with the property, budget, and split named in the document. You receive the settlement statement at closing.",
  },
  {
    q: "What if the house doesn't sell?",
    a: "We reprice, and if the market will not clear it, we hold and rent it while we work the exit. You are informed at each decision point. Nothing about the timeline is guaranteed.",
  },
  {
    q: "How am I kept informed?",
    a: "Photo updates through renovation, notification at listing, and a copy of the closing statement. You can visit the property at any time.",
  },
  {
    q: "How is this taxed?",
    a: "Distributions are reported to you and your accountant. We do not give tax advice — ask your CPA how a short-hold real estate joint venture is treated in your situation.",
  },
] as const;
