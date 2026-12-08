import { PLATFORM } from "@/data/platform-stats";

export const OFFERING = {
  entity: "SSP Capital Fund I, LLC",
  raise: 10_000_000,
  raiseDisplay: "$10,000,000",
  raiseShort: "$10M",
  coupon: 12,
  couponDisplay: "12.0%",
  termMonths: 36,
  termDisplay: "36 mo",
  minimum: 50_000,
  minimumDisplay: "$50,000",
  security: "First position",
  leverage: "None",
  rule: "Reg D 506(c)",
  status: "In Documentation",
  asOf: "Aug 31, 2026",
  prepared: "Sep 2026",
  copyright: "© 2026 Southern Specialty Properties",
} as const;

// Platform-era figures come from the deal tape (data/platform-deals.json) so every
// page agrees with the Track Record. Fields marked "Fund model" feed the hidden Fund
// page only and are still the Aug 31, 2026 snapshot.
const compactMoney = (value: number) =>
  value >= 1_000_000 ? `$${(value / 1_000_000).toFixed(2)}M` : `$${Math.round(value / 1000)}k`;

export const STATS = {
  realizedExits: PLATFORM.exits,
  realizedExitsDisplay: String(PLATFORM.exits),
  closedIn2026Display: String(PLATFORM.closedInLatestYear),
  capitalDeployed: PLATFORM.allInBasis,
  capitalDeployedDisplay: compactMoney(PLATFORM.allInBasis),
  profitRealized: PLATFORM.netProfit,
  profitRealizedDisplay: compactMoney(PLATFORM.netProfit),
  medianProfit: PLATFORM.medianProfit,
  medianProfitDisplay: `$${PLATFORM.medianProfit.toLocaleString("en-US")}`,
  medianHoldDays: PLATFORM.medianHoldDays,
  medianHoldDisplay: `${PLATFORM.medianHoldDays}d`,
  capitalWeightedHoldDays: 93, // Fund model
  profitableClosings: Math.round((PLATFORM.profitable / PLATFORM.exits) * 100),
  profitableClosingsDisplay: `${Math.round((PLATFORM.profitable / PLATFORM.exits) * 100)}%`,
  losingDeals: PLATFORM.losses,
  lossCapitalShareDisplay: "1.12%", // Fund model
  trackedLifetime: 160, // Fund model
  pipelineTotal: 80, // Fund model
  jvDeals: PLATFORM.jvDeals,
  jvProfitDisplay: compactMoney(PLATFORM.jvNetProfit),
} as const;

export const COVERAGE = [
  { label: "Modeled Steady-State Coupon Coverage", value: "~2.9×" },
  { label: "Annual Coupon At Full Raise", value: "$1.2M" },
  { label: "Cash-On-Cash Per Cycle", value: "15.9%" },
  { label: "Capital Turns Per Year", value: "3.9×" },
] as const;

export const PIPELINE = [
  { label: "Leads", value: "27" },
  { label: "Acquired", value: "3" },
  { label: "In renovation", value: "10" },
  { label: "Listed", value: "23" },
  { label: "Under contract", value: "8" },
] as const;

export const HEADLINE_TERMS = [
  { label: "Target Raise", value: OFFERING.raiseDisplay },
  { label: "Coupon, Per Annum", value: OFFERING.couponDisplay },
  { label: "Term", value: OFFERING.termDisplay },
  { label: "Minimum", value: OFFERING.minimumDisplay },
  { label: "Security", value: OFFERING.security },
  { label: "Leverage Ahead Of Notes", value: OFFERING.leverage },
] as const;

export const TERM_SHEET = [
  { label: "Issuer", value: "SSP Capital Fund I, LLC — a single-purpose entity formed for this offering." },
  { label: "Instrument", value: "Secured promissory notes. $50,000 minimum investment." },
  { label: "Target raise", value: "$10,000,000, drawn in tranches gated to acquisition pace." },
  { label: "Coupon", value: "12.0% per annum, paid annually. An 11.0% quarterly-pay and a 13.0% compound-at-maturity option are available." },
  { label: "Term", value: "36 months. Twelve-month lockup, then redemption on 90 days' notice, subject to available cash." },
  { label: "Security", value: "Blanket first-position security interest in all Fund assets — property inventory held free and clear, and cash — plus the personal guaranty of Dustin Cole." },
  { label: "Leverage", value: "None. No debt senior to, or alongside, the notes. This is a covenant, not a policy." },
  { label: "Manager compensation", value: "No management fee, no acquisition fee, no disposition fee. The Manager is paid solely from the residual after the coupon and fund expenses." },
  { label: "Interest reserve", value: "25% of one annual coupon held in cash from first closing." },
  { label: "Reporting", value: "Quarterly portfolio and deal-tape report generated from the operations database. Annual reviewed financial statements." },
  { label: "Eligibility", value: "Verified accredited investors only under SEC Rule 506(c). Self-directed IRA capital accepted; interest reported as 1099-INT income." },
  { label: "Use of proceeds", value: "Acquisition, renovation, and carry of residential inventory owned by the Fund. No distributions to affiliates from note proceeds." },
] as const;

export const COUPON_OPTIONS = [
  { rate: "12.0%", title: "Paid annually", body: "The standard structure. Interest paid once per year on the anniversary of your closing, principal returned at month 36.", featured: true },
  { rate: "11.0%", title: "Paid quarterly", body: "A lower rate in exchange for four payments a year. For investors who want the income on a shorter cycle.", featured: false },
  { rate: "13.0%", title: "Compound at maturity", body: "Nothing paid out along the way. Interest compounds and the full amount is settled with principal at month 36.", featured: false },
] as const;

export const PROTECTIONS = [
  {
    n: "01",
    label: "Collateral",
    title: "Collateral you can independently verify.",
    paragraphs: [
      "The notes are secured by a blanket security agreement over every asset the Fund owns: property inventory, cash, receivables, and the proceeds of every sale. Perfection is public — a UCC-1 financing statement filed against the Fund, searchable by anyone in the state's records in minutes.",
      "For the real estate itself, recorded mortgages are held by a collateral agent for the ratable benefit of all noteholders, with title insurance on every acquisition and defined release-at-closing procedures: when a house sells, the lien releases and attaches automatically to the sale proceeds in the Fund's account. Because the Fund carries no other debt, there is no competition for this collateral.",
    ],
  },
  {
    n: "02",
    label: "Covenants",
    title: "Covenants the Manager cannot waive.",
    paragraphs: [
      "The note documents constrain behavior, not just intentions: no debt senior to or alongside the notes, ever; no single deal over 15% of committed capital; no raw land or unimproved lots; a cash interest reserve of 25% of one annual coupon maintained from first closing; a mandatory pricing review for any property 60 days past its projected sale date; and defined events of default carrying real remedies.",
      "These are terms of the instrument. Changing them requires noteholder consent, not a management decision.",
    ],
  },
  {
    n: "03",
    label: "Transparency",
    title: "Transparency on a schedule, at the deal level.",
    paragraphs: [
      "Every quarter, noteholders receive a portfolio report generated directly from the operations database: the full deal tape — each property's address, basis, budget, status, and days held — alongside portfolio cash, deployment, and a covenant compliance certificate. Annual reviewed financial statements accompany it.",
      "The reporting is granular enough that you can check any house in the portfolio against public listing sites.",
    ],
  },
  {
    n: "04",
    label: "Alignment",
    title: "Alignment, and personal recourse behind it.",
    paragraphs: [
      "The Manager charges no management fee, no acquisition fees, and no disposition fees. Its entire compensation is the residual after the coupon and fund expenses are paid in full. A bad year for noteholders is, structurally, a worse year for the Manager.",
      "Behind that alignment sits recourse: Dustin Cole personally guarantees the notes. And the historical pattern holds the same shape — across 80 realized deals, every dollar of loss was absorbed by the company and its equity partners. No lender has ever taken one.",
    ],
  },
] as const;

export const RISKS = [
  { title: "Real estate and market risk", body: "House prices, days-on-market, and renovation costs vary with conditions the company does not control. The realized record spans Sep 2025–Aug 2026 — one year that included strong and weak quarters, but not a severe housing downturn." },
  { title: "Operating-company exposure", body: "Noteholders are creditors of the operating business. Deal losses and company overhead sit in the entity that owes the coupon. The mitigants are the coverage margin, the interest reserve, the unlevered asset base, and the guaranty — not isolation from operations." },
  { title: "Financial statements in progress", body: "Accounting records are being brought current to the operations database. The overhead figure in the fund model is a management estimate pending that work. Reviewed financial statements are planned before any outside closing and are considered a precondition of this offering." },
  { title: "Key-person concentration", body: "The business depends on Dustin Cole and Travis Vickers. The operations platform reduces, but does not remove, this dependence." },
  { title: "Deployment risk", body: "The coupon accrues on committed capital whether or not it is deployed. Tranche gating is designed to keep idle cash brief; a sustained sourcing shortfall would compress coverage." },
  { title: "Illiquidity", body: "The notes are unregistered securities with a 36-month term, a 12-month lockup, and no secondary market. Investors should expect to hold to maturity." },
  { title: "Data provenance", body: "Figures derive from the company's internal database. It reconciles internally on 79 of 80 deals but is not audited. Certain deals under-record renovation spend, which flatters unit economics modestly." },
  { title: "Past performance", body: "Eighty realized deals is a meaningful sample for this asset class, and it is still one year of one strategy. Past performance does not guarantee future results." },
] as const;

export const DILIGENCE = [
  "Full 80-deal realized tape with settlement statements",
  "Live pipeline detail, deal by deal",
  "The complete fund operating model, with every assumption changeable",
  "Sample recorded lien and title documents",
  "Entity and insurance records",
  "The operations platform itself, demonstrated live",
] as const;

export const STATES = [
  { code: "GA", name: "Georgia" }, { code: "TN", name: "Tennessee" },
  { code: "AL", name: "Alabama" }, { code: "SC", name: "South Carolina" },
  { code: "NC", name: "North Carolina" }, { code: "FL", name: "Florida" },
  { code: "TX", name: "Texas" }, { code: "AZ", name: "Arizona" },
  { code: "OH", name: "Ohio" }, { code: "IN", name: "Indiana" },
  { code: "MO", name: "Missouri" }, { code: "MS", name: "Mississippi" },
  { code: "KY", name: "Kentucky" }, { code: "OK", name: "Oklahoma" },
  { code: "MI", name: "Michigan" },
] as const;

export const LEADERSHIP = [
  { name: "Dustin Cole", image: "/assets/leadership/dustin-cole.jpg", role: "Owner", body: "Founder and signatory on all company transactions. Sets acquisition strategy, and manages capital relationships." },
  { name: "Travis Vickers", image: "/assets/leadership/travis-vickers.jpg", role: "Managing Partner, Operations", body: "Runs day-to-day operations, underwriting analytics, and the operations platform behind every figure the company publishes." },
] as const;

export const PROJECTS = [
  { name: "Baskin Creek Townhomes", image: "/assets/baskin-creek.jpg", location: "215 Circle Dr, Gatlinburg, TN", detail: "Multi-building townhouse community. Licensed GC partner, institutional construction facility.", status: "Delivered" },
  { name: "812 Powder Mill", image: "/assets/powder-mill.jpg", location: "Powder Mill Rd, Sevier County, TN", detail: "Townhouse development in the Gatlinburg short-term rental corridor.", status: "In construction" },
  { name: "Franklin Ridge at the Glades", image: "/assets/franklin-ridge.jpg", location: "811 Franklin, Sevier County, TN", detail: "Largest of the four projects, carried on a dedicated construction facility.", status: "In construction" },
  { name: "The Hollies", image: "/assets/the-hollies.jpg", location: "Sevier County, TN", detail: "Townhouse development, same GC partner and delivery team.", status: "Planning" },
] as const;

export const CONTACT = {
  company: "Southern Specialty Properties, LLC",
  city: "Dacula, Georgia",
  email: "dustin@sspiproperties.com",
  phone: "(770) 480-8675",
  phoneHref: "+17704808675",
  address: "3611 Braselton Hwy, Ste 203, Dacula, GA 30019",
} as const;

export const FORM_OPTIONS = {
  submit: {
    addressPlaceholder: "1428 Sycamore Ave, Macon, GA 31204",
    pricePlaceholder: "$78,000",
    bedsPlaceholder: "3",
    bathsPlaceholder: "2",
    phonePlaceholder: "(478) 555-0142",
    conditions: ["Light cosmetic", "Full renovation", "Major structural", "Unknown"],
  },
  qualify: {
    phonePlaceholder: "(478) 555-0142",
    checkSizes: ["$50,000 – $100,000", "$100,000 – $250,000", "Over $250,000", "Depends on the deal"],
    accreditation: [
      "Income: over $200k individually for the last two years",
      "Income: over $300k jointly for the last two years",
      "Net worth over $1M, excluding primary residence",
      "Series 7, 65, or 82 license holder",
      "Entity with over $5M in assets",
      "Not sure — I'd like to discuss it",
    ],
    timelines: ["Ready now", "Next 30 days", "Next quarter", "Just watching for now"],
    couponPreferences: ["12% paid annually", "11% paid quarterly", "13% compound at maturity"],
    fundingSources: ["Cash", "Self-directed IRA", "Entity"],
    existingPartner: ["Yes", "No"],
  },
} as const;

export const ENGINE_ROWS = [
  { label: "Loan-scoped", count: "32 deals", coc: "13.2%", hold: "85d", annualized: "≈57%", featured: false },
  { label: "JV-scoped", count: "40 deals", coc: "16.6%", hold: "102d", annualized: "≈59%", featured: false },
  { label: "Company cash", count: "8 deals", coc: "32.6%", hold: "97d", annualized: "≈122%", featured: false },
  { label: "All deals", count: "80 deals", coc: "15.9%", hold: "93d", annualized: "≈62%", featured: true },
] as const;

export const SPREAD_ROWS = [
  { label: "Cash invested across 80 deals", value: "$14.93M", strong: false, gain: false, accent: false },
  { label: "Zero-carry net profit", value: "$2.37M", strong: false, gain: false, accent: false },
  { label: "Cash-on-cash per deal cycle", value: "15.9%", strong: true, gain: false, accent: false },
  { label: "Capital-weighted hold", value: "93d", strong: false, gain: false, accent: false },
  { label: "Annual capital turns", value: "3.9×", strong: false, gain: false, accent: false },
  { label: "Annualized on deployed cash", value: "≈60%", strong: true, gain: true, accent: false },
  { label: "Note coupon, per annum", value: "12.0%", strong: true, gain: false, accent: true },
] as const;

export const PROCESS = [
  { n: "01", title: "Documentation", body: "Entity formation, Private Placement Memorandum, note and subscription documents, and Form D and state notice filings, all by securities counsel." },
  { n: "02", title: "Verification", body: "Third-party accredited-investor verification for each subscriber, as Rule 506(c) requires." },
  { n: "03", title: "Tranche closings", body: "Capital is called when there are houses to buy, not before. Closings are gated to acquisition pace." },
  { n: "04", title: "Reporting", body: "Quarterly portfolio summary, full deal tape, and covenant compliance certificate from first closing. Annual reviewed financials." },
] as const;

export const ABOUT_SECTIONS = [
  { n: "01", label: "What we do", title: "Buy the house nobody else can close on.", paragraphs: ["Southern Specialty Properties is a Georgia-based real estate operating company. We acquire distressed single-family homes, renovate them to retail condition, and sell them to owner-occupants. That is the whole business.", "The operating company is not a fund; it buys and sells houses. We put our own capital into every acquisition and bring in a joint-venture partner on the deals where additional equity makes sense.", "Eighty deals have closed and eighty are in the pipeline today, out of one hundred sixty tracked lifetime across fifteen states."], quote: "Three months, not three years. The hold period is the product." },
  { n: "02", label: "How we source", title: "Bank-owned homes, on the day they post.", paragraphs: ["When banks and institutional sellers take title to a foreclosed property, it enters a structured disposition process with a defined bidding timeline. Bids are often sealed. Price matters, but so does certainty — sellers favor buyers who can close without financing contingencies and lengthy delays.", "We monitor new bank-owned and institutional listings nationally, run a first-pass underwrite within hours, and bid with proof of funds. Speed and cash certainty are the edge. Most of our closed deals originated through institutional disposition channels; the balance came from bank REO desks and foreclosure auctions."] },
  { n: "03", label: "How we underwrite", title: "The walk-away number comes first.", paragraphs: ["Every property gets three numbers before it gets a bid: the comparable sale price for a renovated home on that street, a line-item renovation scope priced against our cost codes, and the all-in cost including closing, carry, and selling expenses. The maximum bid falls out of the arithmetic.", "Most properties we underwrite, we pass on. One hundred sixty deals have gone through the model to produce eighty closings. The discipline is in the bids we do not place."], quote: "We publish the seven deals that lost money. A track record without losses is a track record you have not seen all of." },
  { n: "04", label: "How we renovate", title: "A scope, a schedule, and a bench of contractors.", paragraphs: ["Renovations run against a fixed written scope with line-item pricing, not a time-and-materials handshake. We maintain a general contractor bench in each active market, walk the property on day one, and hold draws against completed work.", `Median hold across all closed deals is ${PLATFORM.medianHoldDays} days; average ${PLATFORM.avgHoldDays}. That number is a renovation-management number more than an acquisition number.`] },
  { n: "05", label: "How we finance", title: "Our capital, institutional debt, and one partner per deal.", paragraphs: ["Each deal is capitalized three ways: SSP equity, an institutional lender, and — when the equity gap warrants it — a joint-venture investor. We hold financing relationships with Kiavi for acquisition and rehab debt and Groundfloor for construction.", `Investor capital is committed deal by deal. ${PLATFORM.jvDeals} of the ${PLATFORM.exits} closed deals were JV structures, producing $${(PLATFORM.jvNetProfit / 1_000_000).toFixed(2)}M in net profit split with partners at sale. No management fee, no acquisition fee, no asset management fee, no promote. We make money when the partner makes money.`] },
] as const;

export const DONT_DO = [
  "We do not hold long-term rentals for investors.",
  "We do not pool equity or take discretion over your capital.",
  "We do not wholesale contracts to strangers.",
  "We do not promise returns.",
  "We do not charge fees of any kind on JV capital.",
  "We do not name our investors publicly.",
] as const;

export const DISCLAIMERS = {
  // TODO: counsel review
  preliminary: "SSP Capital Fund I, LLC, a Georgia limited liability company to be formed for this offering, is presented here in a preliminary overview for discussion purposes that is neither an offer to sell nor a solicitation of an offer to buy any security. Any offering of notes will be made only pursuant to a Private Placement Memorandum and related subscription documents, only to investors verified as accredited under SEC Rule 506(c), and only in jurisdictions where permitted. All figures are unaudited and derived from the company's internal operations database as of August 31, 2026. Modeled figures are estimates based on historical averages and are not guarantees. Prospective investors should conduct their own diligence and consult their own legal, tax, and financial advisers. Past performance does not guarantee future results.",
  homeClosing: "SSP Capital Fund I, LLC. Verified accredited investors only under SEC Rule 506(c). This is not an offer to sell or a solicitation of an offer to buy any security; any offering will be made solely pursuant to a Private Placement Memorandum. Past performance does not guarantee future results.",
  footer: "Past results are not indicative of future performance. Real estate investment involves risk, including loss of principal. Nothing on this site is an offer to sell or a solicitation of an offer to buy any security. Investment opportunities are available to verified accredited investors only.",
  coverage: "Coverage figures are modeled from the company's realized averages at $10M committed and 85% deployment. They are estimates, not guarantees, and depend on deal flow, margins, and costs that may differ from the historical record. Unit economics are unaudited and drawn from the company's operations database as of August 31, 2026.",
  terms: "Indicative terms for SSP Capital Fund I, LLC. Offering documents are in preparation by securities counsel; the Private Placement Memorandum will contain complete terms and risk factors and will control. Offered only to investors verified as accredited under SEC Rule 506(c).",
  termSheet: "Terms are indicative and subject to final documentation prepared by securities counsel. The Private Placement Memorandum will contain complete terms and risk factors and will control in all respects.",
  coupon: "Interest at the stated contractual rate on a $50,000 minimum note, assuming no default and no early redemption. Principal returns at maturity. Self-directed IRA capital is accepted; interest is reported as 1099-INT income. Consult your own tax adviser.",
  record: "ROI is net profit as a percentage of cash deployed on the deal, realized at sale. Not annualized. Median hold 86 days; capital-weighted, 93. Past results are not indicative of future performance. Real estate investment involves risk, including loss of principal.",
  inventory: "Accredited investors only. Projected figures are estimates based on current underwriting and are not guarantees. Past results are not indicative of future performance.",
  projected: "Projected figures are estimates from current underwriting, not guarantees. Actual results may differ.",
  qualification: "This is not an offer to sell or a solicitation of an offer to buy any security. Investment opportunities are available to verified accredited investors only. Past results are not indicative of future performance; real estate investment involves risk, including loss of principal.",
  development: "The development line is financed by SSP and its construction lenders. It is not open to joint-venture investment and nothing on this page is an offer of a security.",
  contact: "Southern Specialty Properties, LLC is a Georgia limited liability company. Nothing on this site is an offer to sell or a solicitation of an offer to buy any security. Investment opportunities are available to verified accredited investors only. Past results are not indicative of future performance. Real estate investment involves risk, including loss of principal.",
} as const;

export const PAGE_COPY = {
  home: {
    eyebrow: "$10M Note Offering · SSP Capital Fund I",
    title: "Twelve percent, secured by houses we own",
    accent: "outright.",
    lede: "SSP Capital Fund I, LLC is raising $10,000,000 in secured promissory notes at a 12% annual coupon over a 36-month term. The Fund buys, renovates, and resells distressed single-family homes on an 86-day median cycle, and owns its inventory free and clear — no debt ahead of noteholders. Eighty realized exits and $2.05M of net profit behind it. Verified accredited investors only.",
    spreadBody: ["Every realized deal restated as if bought with cash and carried for free, so the operation's own return is visible without financing noise. That is the stream a coupon is paid from.", "The company has historically paid roughly 20% annualized for institutional bridge debt and more than that to profit-sharing partners — and serviced it without a single lender loss. A 12% secured note sits inside a cost of capital this operation has already carried."],
    whoBody: ["Southern Specialty Properties LLC is a residential real estate investment company owned by Dustin Cole, operating across 15 states with concentration in Georgia, Tennessee, Alabama, Arizona, and Texas. It buys at prices set by distressed-sale processes — principally bank-owned and institutional foreclosure channels — renovates to a repeatable standard through a vetted contractor network, and sells into the entry-level segment. One hundred sixty deals tracked lifetime: 80 sold, 80 in the pipeline today, 74 of them closed between January and August 2026.", "The Fund is a separate single-purpose entity. Noteholders are its creditors, secured by a first-position blanket lien on inventory the Fund owns free and clear, with no debt senior to or alongside the notes, plus the personal guaranty of the owner. The Manager charges no fees and is paid only from what remains after the coupon and expenses."],
    development: "Four townhouse developments in the Gatlinburg and Sevier County market, built with a licensed general contractor and financed through institutional construction facilities. This line sits outside the Fund and is not part of the note collateral. It is here because construction competence is what makes a renovation schedule credible.",
    closing: "The full investor overview goes to verified accredited investors: the 80-deal realized tape with settlement statements, the fund model with every assumption changeable, the collateral and covenant mechanics, and management's own risk disclosures. Request it and we respond within one business day.",
  },
  fund: {
    lede: "A secured note offering funding the continuation of a proven operation: short-cycle residential value-add on an 86-day median hold. The Fund owns its properties outright, carries no debt ahead of noteholders, and pays its Manager nothing until the coupon and expenses are paid in full.",
    why: ["The company has historically financed deals two ways: institutional bridge debt at an all-in cost near 20% annualized, and 50/50 profit-sharing joint ventures that have delivered partners well above that. Both work. Both are expensive, and both are fragmented — a separate negotiation, document set, and closing for every house.", "The Fund consolidates that capital into one instrument at a lower cost to the company and a simpler, secured, fixed-income position for the investor. You are a lender, not a partner: your return does not depend on how any single house performs, and it is not a share of profit. It is a contractual coupon on a note, backed by inventory the Fund owns free and clear."],
    engine: ["$14.93M of cash invested across 80 deals — purchase, renovation, and acquisition costs — produced $2.37M of zero-carry profit. At 15.9% per 93-day cycle, a deployed dollar recycles into roughly 3.9 deals a year, compounding the per-deal margin into an annualized return near 60% on working capital.", "The margin between what the operation earns and what the note pays is the noteholder's cushion."],
    method: "Method: profit = booked net profit + booked holding costs + loan origination at the lender's exact fee structure, verified against 11 full settlement statements. Basis = purchase + renovation + acquisition costs. Deals with unrecorded renovation spend understate basis, so the conservative reading is the mid-fifties.",
    closing: "Verified accredited investors receive the complete investor overview, the 80-deal realized tape with settlement statements, and the fund model with every assumption open to change. We respond within one business day.",
  },
  track: {
    lede: `${PLATFORM.exits} closed acquisitions across ${PLATFORM.states} states, with purchase price, all-in cost, sale price, net profit, ROI, and days held on each one. ${PLATFORM.losses} lost money. They are in the default view. Sort by lowest ROI and read them first.`,
  },
  properties: {
    lede: "Seventy-one properties currently have an open equity position within the broader pipeline. Full underwriting, comps, and rehab budgets are available to verified accredited investors.",
    gate: "Comparable sales, the line-item rehab budget, contractor bids, and the exit model are available to verified accredited investors. Public pages describe the structure; the portal shows the deals.",
  },
  about: {
    lede: `An operating company. ${PLATFORM.exits} realized exits across ${PLATFORM.states} states, tracked deal by deal, with the ${PLATFORM.losses} that lost money published beside the rest.`,
  },
  development: {
    lede: "Ground-up construction in Gatlinburg and Sevier County, Tennessee, built with a licensed general contractor and financed through institutional construction facilities. This is not an offering. It is on the site because it is what makes our renovation schedules credible.",
  },
} as const;
