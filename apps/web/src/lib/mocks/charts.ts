type Shade = 0 | 1 | 2 | 3;

export const timeToInsightTrend = {
  points: [8, 12, 9, 14, 11, 16, 13],
  labels: ["M", "T", "W", "T", "F", "S", "S"],
};

export const upcomingWeek = {
  rowLabels: ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM"],
  matrix: [
    [0, 1, 0, 2, 1, 0, 0],
    [1, 2, 0, 3, 3, 0, 0],
    [2, 1, 1, 2, 3, 0, 0],
    [0, 2, 3, 1, 2, 1, 0],
    [0, 1, 2, 2, 1, 0, 0],
    [1, 0, 1, 3, 2, 1, 0],
    [0, 1, 2, 2, 3, 0, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ],
  legend: [
    { label: "OPEN", shade: 0 as Shade },
    { label: "2 REVIEWS", shade: 1 as Shade },
    { label: "3 REVIEWS", shade: 2 as Shade },
    { label: "FULLY BOOKED", shade: 3 as Shade },
  ],
};

export const ratingTrend = [
  { label: "J", value: 42 },
  { label: "F", value: 46 },
  { label: "M", value: 51 },
  { label: "A", value: 55 },
  { label: "M", value: 62 },
  { label: "J", value: 68 },
  { label: "J", value: 74 },
  { label: "A", value: 79 },
  { label: "S", value: 84 },
  { label: "O", value: 88 },
  { label: "N", value: 93 },
  { label: "D", value: 97 },
];

export const ratingVolatility = {
  rowLabels: ["PAY", "MGMT", "CULTURE", "W-LIFE", "GROWTH", "SECURITY"],
  colLabels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  matrix: [
    [0, 1, 1, 0, 2, 1, 0, 1, 2, 3, 2, 1],
    [1, 2, 3, 2, 1, 0, 1, 2, 3, 3, 2, 2],
    [0, 0, 1, 1, 0, 1, 0, 1, 1, 2, 2, 3],
    [1, 1, 0, 1, 2, 1, 0, 0, 1, 1, 0, 1],
    [0, 1, 2, 2, 3, 2, 1, 2, 2, 3, 3, 2],
    [1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 2, 1],
  ],
  summary: {
    peakMonth: "DEC",
    topDimension: "CULTURE",
    flaggedCells: "9/72",
  },
  legend: [
    { label: "LOW", shade: 0 as Shade },
    { label: "MODERATE", shade: 1 as Shade },
    { label: "HIGH", shade: 2 as Shade },
    { label: "CRITICAL", shade: 3 as Shade },
  ],
};

export const scoreTrend = {
  points: [38, 42, 40, 47, 45, 53, 58],
  labels: ["D-90", "D-60", "D-30", "TODAY"],
};

export const reviewsByTenure = [
  { label: "<1Y", value: 24 },
  { label: "1-3Y", value: 46 },
  { label: "3-5Y", value: 62 },
  { label: "5-10Y", value: 55 },
  { label: "10Y+", value: 38 },
];

export const sectorBenchmark = {
  subtitle: "COMPANY VS. SECTOR AVERAGE [TECH] [201-500 EMPLOYEES]",
  chartTitle: "RANKEDBOLT SCORE",
  axes: [
    { label: "PAY & BENEFITS", company: 72, sector: 38 },
    { label: "MANAGEMENT", company: 29, sector: 24 },
    { label: "CULTURE", company: 35, sector: 31 },
    { label: "WORK-LIFE", company: 41, sector: 36 },
    { label: "12M TREND", company: 58, sector: 33 },
  ],
  legend: [
    { label: "COMPANY, NOVA SYSTEMS", series: "company" as const },
    { label: "SECTOR AVERAGE", series: "sector" as const },
  ],
};

export const payTurnoverScatter = {
  points: [
    { x: 120, y: 90 },
    { x: 210, y: 160 },
    { x: 260, y: 240 },
    { x: 330, y: 260 },
    { x: 380, y: 350 },
    { x: 430, y: 390 },
    { x: 500, y: 430 },
    { x: 540, y: 520 },
    { x: 610, y: 560 },
    { x: 660, y: 610 },
    { x: 700, y: 700 },
    { x: 760, y: 680 },
    { x: 810, y: 780 },
    { x: 860, y: 820 },
    { x: 900, y: 900 },
    { x: 950, y: 870 },
  ],
  xLabel: "PAY SENTIMENT",
  yLabel: "TURNOVER SIGNAL",
  domain: [0, 1000] as [number, number],
};

export const scoreAmplification = {
  subtitle: "RESTRUCTURING IMPACT",
  note: "LAYOFF ANNOUNCEMENT IMPACT: NEGATIVE REVIEW VOLUME AMPLIFIED BY 53%, DRAGGING THE RANKEDBOLT SCORE DOWN.",
  value: "+53%",
  bars: [
    { label: "BASELINE RANKEDBOLT SCORE", value: 58, tone: "default" as const },
    { label: "CURRENT RANKEDBOLT SCORE", value: 89, tone: "high" as const },
  ],
};

export const leadingIndicators = [
  { label: "AI SCORE (90D)", value: "+15%", direction: "up" as const },
  { label: "REVIEW SENTIMENT (90D)", value: "-4%", direction: "down" as const },
];

export const sideBySideComparison = [
  { label: "PAY & BENEFITS", company: 34, sector: 52 },
  { label: "MANAGEMENT", company: 48, sector: 44 },
  { label: "CULTURE", company: 82, sector: 61 },
  { label: "WORK-LIFE", company: 61, sector: 57 },
  { label: "CAREER GROWTH", company: 27, sector: 49 },
  { label: "JOB SECURITY", company: 44, sector: 58 },
];
