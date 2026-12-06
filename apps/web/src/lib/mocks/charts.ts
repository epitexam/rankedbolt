type Shade = 0 | 1 | 2 | 3;

export const timeToInsightTrend = {
  points: [8, 12, 9, 14, 11, 16, 13],
  labels: ["M", "T", "W", "T", "F", "S", "S"],
};

export const upcomingWeek = {
  matrix: [
    [1, 2, 0, 3, 3, 0, 0],
    [2, 1, 1, 2, 3, 0, 0],
    [0, 2, 3, 1, 2, 1, 0],
    [0, 1, 2, 2, 1, 0, 0],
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
