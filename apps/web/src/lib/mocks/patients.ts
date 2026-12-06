export type Entry = {
  analyte: string;
  current: string;
  baseline: string;
  delta: string;
  status: string;
  tone: "normal" | "caution" | "high";
};

export type Patient = {
  name: string;
  age: string;
  gender: string;
  bmi: string;
  smoking: string;
  sample: string;
  confidence: string;
  trend30d: string;
  risk: { label: string; value: number; level: string; tone: "high" | "caution" | "normal" }[];
  entries: Entry[];
  heatmap: (0 | 1 | 2 | 3)[][];
  trend: number[];
  finding: string;
};

export const patients: Record<string, Patient> = {
  "anna-k": {
    name: "ANNA K.",
    age: "46",
    gender: "FEMALE",
    bmi: "23.8",
    smoking: "NON-SMOKER",
    sample: "VALID",
    confidence: "91%",
    trend30d: "+5%",
    risk: [
      { label: "EARLY LUNG RISK", value: 72, level: "HIGH", tone: "high" },
      { label: "ONCOLOGY SIGNAL", value: 29, level: "LOW", tone: "normal" },
      { label: "METABOLIC SIGNAL", value: 41, level: "MODERATE", tone: "caution" },
      { label: "INFLAMMATORY SIGNAL", value: 35, level: "LOW", tone: "normal" },
    ],
    entries: [
      {
        analyte: "ACETONE",
        current: "1.02x",
        baseline: "1.00x",
        delta: "+2%",
        status: "NORMAL",
        tone: "normal",
      },
      {
        analyte: "ISOPRENE",
        current: "0.96x",
        baseline: "1.00x",
        delta: "-4%",
        status: "NORMAL",
        tone: "normal",
      },
      {
        analyte: "ALDEHYDES",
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
    finding:
      "AI HAS IDENTIFIED 5 HIGH-RISK ANOMALIES IN THE LAST PERIOD, PRIMARILY LINKED TO ELEVATED ALDEHYDE LEVELS.",
  },
  "david-l": {
    name: "DAVID L.",
    age: "58",
    gender: "MALE",
    bmi: "27.4",
    smoking: "FORMER SMOKER",
    sample: "VALID",
    confidence: "88%",
    trend30d: "+3%",
    risk: [
      { label: "EARLY LUNG RISK", value: 55, level: "MODERATE", tone: "caution" },
      { label: "ONCOLOGY SIGNAL", value: 22, level: "LOW", tone: "normal" },
      { label: "METABOLIC SIGNAL", value: 61, level: "HIGH", tone: "high" },
      { label: "INFLAMMATORY SIGNAL", value: 30, level: "LOW", tone: "normal" },
    ],
    entries: [
      {
        analyte: "ACETONE",
        current: "1.11x",
        baseline: "1.00x",
        delta: "+11%",
        status: "ELEVATED",
        tone: "high",
      },
      {
        analyte: "ISOPRENE",
        current: "0.99x",
        baseline: "1.00x",
        delta: "-1%",
        status: "NORMAL",
        tone: "normal",
      },
      {
        analyte: "ALDEHYDES",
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
    finding:
      "AI HAS IDENTIFIED 3 HIGH-RISK ANOMALIES IN THE LAST PERIOD, PRIMARILY LINKED TO METABOLIC SHIFT.",
  },
  "maria-g": {
    name: "MARIA G.",
    age: "39",
    gender: "FEMALE",
    bmi: "22.1",
    smoking: "NON-SMOKER",
    sample: "VALID",
    confidence: "93%",
    trend30d: "+2%",
    risk: [
      { label: "EARLY LUNG RISK", value: 34, level: "LOW", tone: "normal" },
      { label: "ONCOLOGY SIGNAL", value: 12, level: "LOW", tone: "normal" },
      { label: "METABOLIC SIGNAL", value: 28, level: "LOW", tone: "normal" },
      { label: "INFLAMMATORY SIGNAL", value: 58, level: "HIGH", tone: "high" },
    ],
    entries: [
      {
        analyte: "ACETONE",
        current: "1.01x",
        baseline: "1.00x",
        delta: "+1%",
        status: "NORMAL",
        tone: "normal",
      },
      {
        analyte: "ISOPRENE",
        current: "0.94x",
        baseline: "1.00x",
        delta: "-6%",
        status: "CAUTION",
        tone: "caution",
      },
      {
        analyte: "ALDEHYDES",
        current: "1.02x",
        baseline: "1.00x",
        delta: "+2%",
        status: "NORMAL",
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
      "AI HAS IDENTIFIED 2 HIGH-RISK ANOMALIES IN THE LAST PERIOD, PRIMARILY LINKED TO INFLAMMATORY SPIKE.",
  },
};

const otherPatients: Record<string, Patient> = {
  "emily-smith": patients["maria-g"],
  "olivia-chen": patients["maria-g"],
  "ben-carter": patients["david-l"],
  "olivia-johnson": patients["maria-g"],
  "olivia-smith": patients["maria-g"],
};

export const findPatient = (slug: string): Patient | undefined =>
  patients[slug] ?? otherPatients[slug];

export const patientDirectory = [
  { slug: "anna-k", name: "ANNA K.", detail: "LUNG RISK: HIGH" },
  { slug: "david-l", name: "DAVID L.", detail: "METABOLIC SHIFT" },
  { slug: "maria-g", name: "MARIA G.", detail: "INFLAMMATORY SPIKE" },
  { slug: "emily-smith", name: "EMILY SMITH", detail: "READY FOR REVIEW" },
  { slug: "olivia-chen", name: "OLIVIA CHEN", detail: "READY FOR REVIEW" },
  { slug: "ben-carter", name: "BEN CARTER", detail: "READY FOR REVIEW" },
  { slug: "olivia-johnson", name: "OLIVIA JOHNSON", detail: "READY FOR REVIEW" },
  { slug: "olivia-smith", name: "OLIVIA SMITH", detail: "READY FOR REVIEW" },
];

export const readyForReview = patientDirectory.filter((item) => item.detail === "READY FOR REVIEW");

export const highRiskPatients = patientDirectory.filter(
  (item) => item.detail !== "READY FOR REVIEW",
);
