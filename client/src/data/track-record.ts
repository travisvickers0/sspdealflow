export type PlatformDeal = {
  id: number;
  address: string;
  city: string;
  st: string;
  source: string;
  capital: string;
  buy: number;
  allIn: number;
  net: number;
  sale: number;
  days: number;
  sold: string;
  bought: string;
  wholesale: boolean;
};

import { PLATFORM, PLATFORM_AS_OF } from "@/data/platform-stats";

// Lifetime and yearly figures below are hand-kept. When the tape is refreshed
// (scripts/refresh-track-record.mjs), add the new deals it reports to the 2026
// rows, the lifetime totals and Era IV. Last refreshed from the SSP Dashboard on Dec 8, 2026.

export const TRACK_RECORD_COPY = {
  tierOneEyebrow: "Realized Track Record · 2015–2026",
  tierOneTitleStart: "Eleven years.",
  tierOneTitleAccent: "854 properties.",
  tierOneTitleEnd: "Every one of them counted.",
  tierOneLede:
    "Every closed deal Southern Specialty Properties has records for, by year — 828 foreclosure flips, 23 Gatlinburg cabins built from the ground up, and 3 lot resales — including the 179 that lost money. Twelve years, twelve profitable years. Below it, every deal since September 2025, tracked in the operations database with settlement statements available in diligence.",
  tierTwoEyebrow: "Tier Two · The Verified Tape",
  tierTwoTitleStart: "Since September 2025,",
  tierTwoTitleAccent: "deal by deal.",
  tierTwoLede: `${PLATFORM.exits} exits from September 2025 through ${PLATFORM_AS_OF}, every one tracked in the operations database from bid to closing. ${PLATFORM.losses} lost money; sort by lowest margin and read them first. Settlement statements for each are available to verified investors.`,
  csvButton: `Download the ${PLATFORM.exits}-deal CSV`,
  disclosure:
    "Management-prepared from company records and the operations database; unaudited. Profit to SSP is the deal-level result after joint-venture partner splits and before company overhead. Margin on basis is net profit as a percentage of purchase, renovation, carrying and selling costs as booked; it is not annualized. Three platform-era exits were same-day or next-day assignments or double closings; they are included in counts and profit and excluded from hold-time and margin statistics. Past performance does not guarantee future results.",
} as const;

export const LIFETIME_STATS = [
  {
    value: "854",
    label: "Realized exits",
    detail: "828 flips · 23 cabin builds · 3 lots",
    accent: false,
  },
  {
    value: "$9.06M",
    label: "Profit to SSP",
    detail: "after joint-venture splits",
    accent: true,
  },
  {
    value: "12 of 12",
    label: "Years profitable",
    detail: "thinnest year 2022, +$83k",
    accent: false,
  },
  {
    value: "21%",
    label: "Deals that lost money",
    detail: `179 of 854 · ${((PLATFORM.losses / PLATFORM.exits) * 100).toFixed(1)}% in the platform era`,
    accent: false,
  },
] as const;

export const YEARLY_RECORD = [
  { year: 2015, deals: 173, tn: 0, profit: 1_238_923, losers: 38 },
  { year: 2016, deals: 175, tn: 0, profit: 692_063, losers: 36 },
  { year: 2017, deals: 152, tn: 0, profit: 476_550, losers: 52 },
  { year: 2018, deals: 52, tn: 0, profit: 386_150, losers: 12 },
  { year: 2019, deals: 68, tn: 0, profit: 900_594, losers: 7 },
  { year: 2020, deals: 61, tn: 0, profit: 1_059_641, losers: 10 },
  { year: 2021, deals: 13, tn: 0, profit: 348_595, losers: 0 },
  { year: 2022, deals: 17, tn: 1, profit: 82_777, losers: 5 },
  { year: 2023, deals: 21, tn: 13, profit: 936_778, losers: 4 },
  { year: 2024, deals: 11, tn: 11, profit: 1_015_984, losers: 2 },
  { year: 2025, deals: 7, tn: 1, profit: 155_512, losers: 0 },
  { year: 2026, deals: 104, tn: 0, profit: 1_770_916, losers: 13 },
] as const;

export const TRACK_RECORD_CHARTS = {
  dealMax: 180,
  dealAxis: ["180", "90", "0"],
  profitMax: 2_000_000,
  profitAxis: ["$2M", "$1M", "$0"],
} as const;

export const ERAS = [
  {
    numeral: "I",
    years: "2015–2018",
    title: "High-volume foreclosures",
    exits: "552",
    profit: "$2.79M",
    lost: "25%",
    description: "Small houses, ~$5k a deal, hundreds a year.",
  },
  {
    numeral: "II",
    years: "2019–2021",
    title: "Larger flips, JV capital",
    exits: "142",
    profit: "$2.31M",
    lost: "12%",
    description: "Average profit per deal quadrupled.",
  },
  {
    numeral: "III",
    years: "2022–2025",
    title: "The pivot: Gatlinburg cabins",
    exits: "49",
    profit: "$2.04M",
    lost: "22%",
    description:
      "The foreclosure moratorium shut the core market; SSP built and sold 23 cabins and 3 lots ($18.0M) to get through it.",
  },
  {
    numeral: "IV",
    years: "2025–present",
    title: "Foreclosures return",
    exits: "111",
    profit: "$1.93M",
    lost: "11.7%",
    description:
      `The core market came back Q4 2025; ${PLATFORM.exits} foreclosure flips on the operations platform, ${PLATFORM.medianHoldDays}-day median hold.`,
  },
] as const;

export const YEARLY_TABLE_HEADERS = [
  "Year",
  "Deals",
  "of which TN builds/lots",
  "Profit to SSP",
  "Losing",
  "Loss rate",
  "Avg profit/deal",
  "Purchase volume",
  "Avg days held (all types)",
] as const;

export const YEARLY_TABLE_ROWS = [
  ["2015", "a", "173", "—", "$1,238,923", "38", "22.0%", "$7,161", "3 of 173 priced", "98"],
  ["2016", "", "175", "—", "$692,063", "36", "20.6%", "$3,955", "$8,328,255", "132"],
  ["2017", "", "152", "—", "$476,550", "52", "34.2%", "$3,135", "$4,385,596", "—"],
  ["2018", "", "52", "—", "$386,150", "12", "23.1%", "$7,426", "$3,319,992", "—"],
  ["2019", "", "68", "—", "$900,594", "7", "10.3%", "$13,244", "$5,721,704", "163"],
  ["2020", "", "61", "—", "$1,059,641", "10", "16.4%", "$17,371", "$8,516,046", "211"],
  ["2021", "", "13", "—", "$348,595", "0", "0.0%", "$26,815", "$1,866,550", "177"],
  ["2022", "c", "17", "1", "$82,777", "5", "29.4%", "$4,869", "$2,615,753", "513"],
  ["2023", "e", "21", "13", "$936,778", "4", "19.0%", "$44,608", "$2,215,371", "595"],
  ["2024", "b", "11", "11", "$1,015,984", "2", "18.2%", "$92,362", "$822,457", "796"],
  ["2025", "", "7", "1", "$155,512", "0", "0.0%", "$22,216", "$997,194", "56"],
  ["2026 YTD", "d", "104", "—", "$1,770,916", "13", "12.5%", "$17,028", "$18,480,176", "112"],
] as const;

export const YEARLY_TOTAL_ROW = [
  "Total",
  "",
  "854",
  "26",
  "$9,064,484",
  "179",
  "21.0%",
  "$10,614",
  "$57,846,095",
  "—",
] as const;

export const ERA_TABLE_BANDS = [
  { numeral: "I", label: "High-volume foreclosures · 2015–2018", start: 0, end: 4 },
  { numeral: "II", label: "Larger flips, JV capital · 2019–2021", start: 4, end: 7 },
  { numeral: "III", label: "The pivot — Gatlinburg cabins · 2022–2025", start: 7, end: 10 },
  { numeral: "IV", label: "Foreclosures return · 2025–", start: 10, end: 12 },
] as const;

export const TRACK_RECORD_FOOTNOTES = [
  {
    key: "a",
    text: "2015 records carry address, month and signed profit only; no prices or dates.",
  },
  {
    key: "b",
    text: "2024: eight cabin builds and three lot resales, including the era's only two losses (1906 and 1910 Beach Front, −$8k and −$4.5k).",
  },
  {
    key: "c",
    text: "2022: sixteen flips carried through the pandemic (513-day average hold, five losses) plus the first cabin sale — 814 Chalet Village, closed 30 Dec 2022 ($418k deal profit, split 50/50). The thinnest year, and still positive.",
  },
  {
    key: "d",
    text: `2026 is January through ${PLATFORM_AS_OF}. Deal-level profit before partner splits for the ${PLATFORM.exits} platform-era deals is $${(PLATFORM.netProfit / 1_000_000).toFixed(2)}M; the $1.77M shown here is SSP's share, on the same basis as every earlier year.`,
  },
  {
    key: "e",
    text: "2023: 8 foreclosure flips ($65k) and 13 cabin builds ($872k to SSP after 50/50 splits on five of them). Cabin figures come from per-cabin cost breakdowns. 2025: six flips plus the final cabin (2615 Whippoorwill, Apr 2025).",
  },
] as const;

export const PLATFORM_SORT_OPTIONS = [
  { value: "newest", label: "Newest close first" },
  { value: "marginLow", label: "Lowest margin first" },
  { value: "marginHigh", label: "Highest margin first" },
  { value: "profitHigh", label: "Largest net profit" },
  { value: "holdLow", label: "Shortest hold" },
] as const;

export type PlatformSort = (typeof PLATFORM_SORT_OPTIONS)[number]["value"];
