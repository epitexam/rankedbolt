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
    { label: "AVAILABLE", shade: 0 as Shade },
    { label: "2 PATIENTS", shade: 1 as Shade },
    { label: "3 PATIENTS", shade: 2 as Shade },
    { label: "FULLY BOOKED", shade: 3 as Shade },
  ],
};

export const aldehydeTrend = [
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

export const biomarkerVolatility = {
  matrix: [
    [1, 2, 3, 2, 1, 0, 1],
    [2, 3, 2, 3, 2, 1, 0],
    [1, 2, 3, 3, 2, 1, 1],
    [0, 1, 2, 3, 2, 1, 0],
  ],
  legend: [
    { label: "LOW", shade: 0 as Shade },
    { label: "MODERATE", shade: 1 as Shade },
    { label: "HIGH", shade: 2 as Shade },
    { label: "CRITICAL", shade: 3 as Shade },
  ],
};

export const riskScoreTrend = {
  points: [38, 42, 40, 47, 45, 53, 58],
  labels: ["D-90", "D-60", "D-30", "TODAY"],
};

export const patientVisits = [
  { label: "18-29", value: 24 },
  { label: "30-39", value: 46 },
  { label: "40-49", value: 62 },
  { label: "50-59", value: 55 },
  { label: "60+", value: 38 },
];

export const demographicBenchmark = {
  subtitle: "PATIENT VS. COHORT AVERAGE [FEMALES] [45-50] [NON-SMOKER]",
  chartTitle: "LUNG RISK",
  axes: [
    { label: "LUNG RISK", patient: 72, cohort: 38 },
    { label: "ONCOLOGY", patient: 29, cohort: 24 },
    { label: "INFLAMMATORY", patient: 35, cohort: 31 },
    { label: "METABOLIC", patient: 41, cohort: 36 },
    { label: "12M HISTORY", patient: 58, cohort: 33 },
  ],
  legend: [
    { label: "PATIENT, ANNA K.", series: "patient" as const },
    { label: "COHORT AVERAGE", series: "cohort" as const },
  ],
};

export const aldehydeInflammationScatter = {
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
  xLabel: "ALDEHYDE LEVELS",
  yLabel: "INFLAMMATORY SIGNAL",
  domain: [0, 1000] as [number, number],
};

export const riskAmplification = {
  subtitle: "ENVIRONMENTAL IMPACT",
  note: "CRITICAL IMPACT OF AIR POLLUTION: BASELINE LUNG RISK AMPLIFIED BY 53%.",
  value: "+53%",
  bars: [
    { label: "BASELINE LUNG RISK", value: 58, tone: "default" as const },
    { label: "CURRENT LUNG RISK", value: 89, tone: "high" as const },
  ],
};

export const leadingIndicators = [
  { label: "AI RISK SCORE (90D)", value: "+15%", direction: "up" as const },
  { label: "PHYSICAL FEV1 (90D)", value: "-4%", direction: "down" as const },
];

export const sideBySideComparison = [
  { label: "ACETONE", value: 34 },
  { label: "ISOPRENE", value: 48 },
  { label: "ALDEHYDES", value: 82 },
  { label: "PENTANE", value: 61 },
  { label: "STYRENE", value: 27 },
  { label: "AMMONIA", value: 44 },
];
