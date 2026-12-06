export type Rating = {
  dimension: string;
  current: string;
  baseline: string;
  delta: string;
  status: string;
  tone: "normal" | "caution" | "high";
};

export type Company = {
  name: string;
  sector: string;
  size: string;
  hq: string;
  reviews: string;
  rank: string;
  percentile: string;
  dataStatus: string;
  confidence: string;
  trend30d: string;
  scores: { label: string; value: number; level: string; tone: "high" | "caution" | "normal" }[];
  ratings: Rating[];
  heatmap: (0 | 1 | 2 | 3)[][];
  trend: number[];
  finding: string;
};

export const companies: Record<string, Company> = {
  "nova-systems": {
    name: "NOVA SYSTEMS",
    sector: "TECH",
    size: "201-500",
    hq: "PARIS, FR",
    reviews: "412 REVIEWS",
    rank: "12",
    percentile: "78TH",
    dataStatus: "VERIFIED",
    confidence: "91%",
    trend30d: "+5%",
    scores: [
      { label: "RANKEDBOLT SCORE", value: 72, level: "HIGH", tone: "high" },
      { label: "TURNOVER SIGNAL", value: 29, level: "LOW", tone: "normal" },
      { label: "BURNOUT SIGNAL", value: 41, level: "MODERATE", tone: "caution" },
      { label: "SENTIMENT SIGNAL", value: 35, level: "LOW", tone: "normal" },
    ],
    ratings: [
      {
        dimension: "PAY & BENEFITS",
        current: "1.02x",
        baseline: "1.00x",
        delta: "+2%",
        status: "NOMINAL",
        tone: "normal",
      },
      {
        dimension: "MANAGEMENT",
        current: "0.96x",
        baseline: "1.00x",
        delta: "-4%",
        status: "NOMINAL",
        tone: "normal",
      },
      {
        dimension: "WORK-LIFE BALANCE",
        current: "1.18x",
        baseline: "1.00x",
        delta: "+18%",
        status: "ELEVATED",
        tone: "high",
      },
    ],
    heatmap: [
      [1, 2, 3, 2, 1, 0, 1],
      [2, 3, 3, 2, 1, 1, 0],
      [1, 2, 3, 3, 2, 1, 1],
      [0, 1, 2, 3, 2, 1, 0],
      [1, 1, 2, 2, 1, 0, 0],
    ],
    trend: [30, 34, 33, 40, 38, 46, 52],
    finding: "AI HAS FLAGGED 5 ANOMALIES IN RECENT REVIEWS, PRIMARILY LINKED TO OVERTIME REPORTS.",
  },
  "atlas-finance": {
    name: "ATLAS FINANCE",
    sector: "FINANCE",
    size: "501-1000",
    hq: "LONDON, UK",
    reviews: "268 REVIEWS",
    rank: "31",
    percentile: "54TH",
    dataStatus: "VERIFIED",
    confidence: "88%",
    trend30d: "+3%",
    scores: [
      { label: "RANKEDBOLT SCORE", value: 55, level: "MODERATE", tone: "caution" },
      { label: "TURNOVER SIGNAL", value: 22, level: "LOW", tone: "normal" },
      { label: "BURNOUT SIGNAL", value: 61, level: "HIGH", tone: "high" },
      { label: "SENTIMENT SIGNAL", value: 30, level: "LOW", tone: "normal" },
    ],
    ratings: [
      {
        dimension: "PAY & BENEFITS",
        current: "1.11x",
        baseline: "1.00x",
        delta: "+11%",
        status: "ELEVATED",
        tone: "high",
      },
      {
        dimension: "MANAGEMENT",
        current: "0.99x",
        baseline: "1.00x",
        delta: "-1%",
        status: "NOMINAL",
        tone: "normal",
      },
      {
        dimension: "WORK-LIFE BALANCE",
        current: "1.06x",
        baseline: "1.00x",
        delta: "+6%",
        status: "CAUTION",
        tone: "caution",
      },
    ],
    heatmap: [
      [0, 1, 2, 2, 1, 0, 0],
      [1, 2, 2, 3, 2, 1, 0],
      [1, 1, 3, 2, 2, 1, 1],
      [0, 1, 2, 2, 1, 1, 0],
      [0, 0, 1, 2, 1, 0, 0],
    ],
    trend: [40, 38, 42, 41, 45, 44, 48],
    finding: "AI HAS FLAGGED 3 ANOMALIES IN RECENT REVIEWS, PRIMARILY LINKED TO BURNOUT SIGNALS.",
  },
  "bluebird-retail": {
    name: "BLUEBIRD RETAIL",
    sector: "RETAIL",
    size: "51-200",
    hq: "LYON, FR",
    reviews: "156 REVIEWS",
    rank: "57",
    percentile: "22ND",
    dataStatus: "VERIFIED",
    confidence: "93%",
    trend30d: "+2%",
    scores: [
      { label: "RANKEDBOLT SCORE", value: 34, level: "LOW", tone: "normal" },
      { label: "TURNOVER SIGNAL", value: 12, level: "LOW", tone: "normal" },
      { label: "BURNOUT SIGNAL", value: 28, level: "LOW", tone: "normal" },
      { label: "SENTIMENT SIGNAL", value: 58, level: "HIGH", tone: "high" },
    ],
    ratings: [
      {
        dimension: "PAY & BENEFITS",
        current: "1.01x",
        baseline: "1.00x",
        delta: "+1%",
        status: "NOMINAL",
        tone: "normal",
      },
      {
        dimension: "MANAGEMENT",
        current: "0.94x",
        baseline: "1.00x",
        delta: "-6%",
        status: "CAUTION",
        tone: "caution",
      },
      {
        dimension: "WORK-LIFE BALANCE",
        current: "1.02x",
        baseline: "1.00x",
        delta: "+2%",
        status: "NOMINAL",
        tone: "normal",
      },
    ],
    heatmap: [
      [0, 0, 1, 1, 0, 0, 0],
      [1, 1, 2, 1, 1, 0, 0],
      [0, 2, 2, 2, 1, 1, 0],
      [0, 1, 1, 2, 1, 0, 0],
      [0, 0, 1, 1, 0, 0, 0],
    ],
    trend: [22, 25, 24, 28, 27, 30, 32],
    finding:
      "AI HAS FLAGGED 2 ANOMALIES IN RECENT REVIEWS, PRIMARILY LINKED TO A NEGATIVE SENTIMENT SPIKE.",
  },
};

const otherCompanies: Record<string, Company> = {
  "meridian-labs": companies["bluebird-retail"],
  "vertex-group": companies["bluebird-retail"],
  "kestrel-media": companies["atlas-finance"],
  "harbor-works": companies["bluebird-retail"],
  "summit-legal": companies["bluebird-retail"],
};

export const findCompany = (slug: string): Company | undefined =>
  companies[slug] ?? otherCompanies[slug];

export const companyDirectory = [
  { slug: "nova-systems", name: "NOVA SYSTEMS", detail: "RANKEDBOLT SCORE: HIGH" },
  { slug: "atlas-finance", name: "ATLAS FINANCE", detail: "BURNOUT SIGNALS" },
  { slug: "bluebird-retail", name: "BLUEBIRD RETAIL", detail: "SENTIMENT SPIKE" },
  { slug: "meridian-labs", name: "MERIDIAN LABS", detail: "PENDING MODERATION" },
  { slug: "vertex-group", name: "VERTEX GROUP", detail: "PENDING MODERATION" },
  { slug: "kestrel-media", name: "KESTREL MEDIA", detail: "PENDING MODERATION" },
  { slug: "harbor-works", name: "HARBOR WORKS", detail: "PENDING MODERATION" },
  { slug: "summit-legal", name: "SUMMIT LEGAL", detail: "PENDING MODERATION" },
];

export const pendingModeration = companyDirectory.filter(
  (item) => item.detail === "PENDING MODERATION",
);

export const lowRatedCompanies = companyDirectory.filter(
  (item) => item.detail !== "PENDING MODERATION",
);
