export const scoreTrend12m = {
  points: [58, 61, 60, 63, 65, 64, 67, 69, 68, 71, 73, 74],
  labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
};

export const keyMetricsSnapshot = [
  { label: "SALARY INDEX % MARKET", value: 74 },
  { label: "BENEFITS COVERAGE", value: 82 },
  { label: "RETENTION SCORE", value: 68 },
  { label: "ENGAGEMENT %", value: 79 },
];

export const ratingIndex = [
  { label: "PAY & BENEFITS", value: "3.4 / 5", delta: "+0.2", tone: "normal" as const },
  { label: "MANAGEMENT", value: "2.8 / 5", delta: "-0.6", tone: "high" as const },
  { label: "WORK-LIFE BALANCE", value: "3.9 / 5", delta: "+0.4", tone: "normal" as const },
  { label: "CULTURE", value: "3.1 / 5", delta: "-0.3", tone: "caution" as const },
  { label: "CAREER GROWTH", value: "2.6 / 5", delta: "-0.9", tone: "high" as const },
  { label: "JOB SECURITY", value: "3.3 / 5", delta: "+0.1", tone: "normal" as const },
];

export type Scenario = { id: string; label: string; delta: number; checked: boolean };

export const simulatorScenarios: Scenario[] = [
  { id: "remote-work", label: "REMOTE WORK EXPANSION", delta: -12, checked: true },
  { id: "salary-revision", label: "SALARY REVISION +5%", delta: -8, checked: false },
  { id: "new-management", label: "NEW MANAGEMENT", delta: -6, checked: false },
  { id: "layoff-rumors", label: "LAYOFF RUMORS", delta: 7, checked: true },
];

export const baselineScore = 89;

export const companyHistory = [
  {
    date: "NOV 28",
    title: "REVIEW WAVE IMPORTED",
    detail: "BATCH #218 — 14 NEW REVIEWS LOGGED — SOURCE: EMPLOYEE PANEL",
  },
  {
    date: "NOV 21",
    title: "PAY BENCHMARK UPDATED",
    detail: "SALARY INDEX 74% OF MARKET — +2 PTS VS. OCTOBER",
  },
  {
    date: "NOV 09",
    title: "LAYOFF RUMOR ALERT",
    detail: "SPIKE IN UNVERIFIED CLAIMS — 3-DAY DETECTION WINDOW FLAGGED",
  },
  {
    date: "OCT 30",
    title: "SECTOR RE-RANKING",
    detail: "COMPANY MOVED TO 78TH PERCENTILE OF SECTOR [TECH 201-500]",
  },
  {
    date: "OCT 14",
    title: "EMPLOYER RESPONSE REVIEWED",
    detail: "OFFICIAL REPLY PUBLISHED — MODERATION VERDICT: PUBLISHED",
  },
  {
    date: "SEP 25",
    title: "PROFILE CREATED",
    detail: "FIRST FULL AGGREGATION — RANKEDBOLT SCORE 58/100",
  },
];

export const analystNotes = [
  {
    author: "MODERATOR",
    date: "NOV 28",
    title: "PAY & TURNOVER CORRELATION REVIEWED",
    detail:
      "R=0.82 CORRELATION CONFIRMS COMPENSATION TRIGGER. KEEP THE PROFILE FLAGGED, RE-CHECK IN 2 WEEKS.",
  },
  {
    author: "MODERATOR",
    date: "NOV 14",
    title: "REVIEW SAMPLE AUDIT",
    detail: "REPORTS OF UNPAID OVERTIME CLUSTER IN Q4 REVIEWS. NO BRIBERY SIGNALS DETECTED SO FAR.",
  },
  {
    author: "AI ASSISTANT",
    date: "NOV 09",
    title: "ANOMALY FLAGGED",
    detail:
      "MANAGEMENT/CAREER-GROWTH SHIFT SINCE Q3 EXCEEDS SECTOR BAND. SUGGESTED ACTION: REQUEST EMPLOYER RESPONSE.",
  },
];

export const activeRequests = [
  {
    title: "PAY DATA AUDIT — QUARTERLY",
    detail: "NEXT RUN: DEC 05 — RECURRING REQUEST",
    status: "IN PROGRESS",
    tone: "normal" as const,
  },
  {
    title: "EMPLOYER INTERVIEW — Q4",
    detail: "SCHEDULED DEC 12 — HR LIAISON",
    status: "SCHEDULED",
    tone: "normal" as const,
  },
  {
    title: "REVIEW SOURCE AUDIT",
    detail: "REQUESTED BY MODERATION — 30D PANEL LOG",
    status: "PENDING",
    tone: "caution" as const,
  },
];
