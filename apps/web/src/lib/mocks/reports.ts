export const fev1Trend = {
  points: [58, 61, 60, 63, 65, 64, 67, 69, 68, 71, 73, 74],
  labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
};

export const spirometrySnapshot = [
  { label: "FEV1 % PRED.", value: 74 },
  { label: "FVC % PRED.", value: 82 },
  { label: "FEV1/FVC", value: 68 },
  { label: "PEF % PRED.", value: 79 },
];

export const biomarkerIndex = [
  { label: "ACETONE", value: "34 ppb", delta: "+2.1", tone: "normal" as const },
  { label: "ISOPRENE", value: "48 ppb", delta: "-0.8", tone: "normal" as const },
  { label: "ALDEHYDES", value: "82 ppb", delta: "+14.6", tone: "high" as const },
  { label: "PENTANE", value: "61 ppb", delta: "+9.3", tone: "caution" as const },
  { label: "STYRENE", value: "27 ppb", delta: "+0.4", tone: "normal" as const },
  { label: "AMMONIA", value: "44 ppb", delta: "-1.2", tone: "normal" as const },
];

export type Scenario = { id: string; label: string; delta: number; checked: boolean };

export const simulatorScenarios: Scenario[] = [
  { id: "air-filtration", label: "HOME AIR FILTRATION", delta: -12, checked: true },
  { id: "exposure-reduction", label: "COMMUTE EXPOSURE CUT", delta: -8, checked: false },
  { id: "adherence", label: "TREATMENT ADHERENCE 95%", delta: -6, checked: false },
  { id: "season-pollen", label: "HIGH POLLEN SEASON", delta: 7, checked: true },
];

export const baselineRisk = 89;

export const patientHistory = [
  {
    date: "NOV 28",
    title: "BREATH SAMPLE COLLECTION",
    detail: "SESSION #218 — 14 MARKERS LOGGED — DEVICE RB-02",
  },
  {
    date: "NOV 21",
    title: "SPIROMETRY FOLLOW-UP",
    detail: "FEV1 74% PRED. — +2 PTS VS. OCTOBER",
  },
  {
    date: "NOV 09",
    title: "POLLUTION EXPOSURE ALERT",
    detail: "PM2.5 PEAK 61 µG/M³ — 3-DAY EXPOSURE WINDOW FLAGGED",
  },
  {
    date: "OCT 30",
    title: "COHORT RE-BENCHMARKING",
    detail: "PATIENT MOVED TO 78TH PERCENTILE OF COHORT [FEMALES 45-50]",
  },
  {
    date: "OCT 14",
    title: "TREATMENT PLAN REVIEW",
    detail: "INHALED CORTICOSTEROIDS — ADHERENCE 91%",
  },
  {
    date: "SEP 25",
    title: "BASELINE ESTABLISHED",
    detail: "FIRST FULL PANEL — LUNG RISK SCORE 58/100",
  },
];

export const clinicalNotes = [
  {
    author: "DR. CHEN",
    date: "NOV 28",
    title: "ALDEHYDE CORRELATION REVIEWED",
    detail:
      "R=0.82 CORRELATION CONFIRMS ENVIRONMENTAL TRIGGER. MAINTAIN FILTRATION PROTOCOL, RE-CHECK IN 2 WEEKS.",
  },
  {
    author: "DR. CHEN",
    date: "NOV 14",
    title: "PATIENT INTERVIEW",
    detail:
      "REPORTS MORNING STIFFNESS AND REDUCED EXERCISE TOLERANCE. NO NOCTURNAL SYMPTOMS DECLARED.",
  },
  {
    author: "AI ASSISTANT",
    date: "NOV 09",
    title: "ANOMALY FLAGGED",
    detail:
      "ALDEHYDE/PENTANE SHIFT SINCE Q3 EXCEEDS COHORT BAND. SUGGESTED ACTION: REVIEW LOCAL AQI HISTORY.",
  },
];

export const activeOrders = [
  {
    title: "BREATH ANALYSIS PANEL — WEEKLY",
    detail: "NEXT COLLECTION: DEC 05 — STANDING ORDER",
    status: "IN PROGRESS",
    tone: "normal" as const,
  },
  {
    title: "SPIROMETRY — Q4 FOLLOW-UP",
    detail: "SCHEDULED DEC 12 — PULMONOLOGY UNIT",
    status: "SCHEDULED",
    tone: "normal" as const,
  },
  {
    title: "AQI EXPOSURE AUDIT",
    detail: "REQUESTED BY DR. CHEN — HOME + COMMUTE LOG 30D",
    status: "PENDING",
    tone: "caution" as const,
  },
];
