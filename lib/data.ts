export interface EuCountry {
  id: string;
  name: string;
  sanctionScore: number; // 0-100
  individualsSanctioned: number;
  entitiesSanctioned: number;
  dateOfDecision: string; // ISO date
  trend: number[]; // last 7 days of sanction score (for mini-chart)
  // SVG positioning (simplified grid to approximate Europe)
  x: number;
  y: number;
  width: number;
  height: number;
}

export const euCountries: EuCountry[] = [
  {
    id: "AT",
    name: "Austria",
    sanctionScore: 65,
    individualsSanctioned: 12,
    entitiesSanctioned: 3,
    dateOfDecision: "2026-05-12",
    trend: [55, 58, 60, 62, 63, 64, 65],
    x: 120,
    y: 80,
    width: 40,
    height: 30,
  },
  {
    id: "BE",
    name: "Belgium",
    sanctionScore: 78,
    individualsSanctioned: 18,
    entitiesSanctioned: 5,
    dateOfDecision: "2026-05-12",
    trend: [70, 72, 74, 75, 76, 77, 78],
    x: 80,
    y: 60,
    width: 35,
    height: 25,
  },
  {
    id: "DE",
    name: "Germany",
    sanctionScore: 90,
    individualsSanctioned: 25,
    entitiesSanctioned: 8,
    dateOfDecision: "2026-05-12",
    trend: [80, 82, 85, 87, 88, 89, 90],
    x: 110,
    y: 50,
    width: 50,
    height: 35,
  },
  {
    id: "FR",
    name: "France",
    sanctionScore: 85,
    individualsSanctioned: 22,
    entitiesSanctioned: 6,
    dateOfDecision: "2026-05-12",
    trend: [75, 78, 80, 82, 83, 84, 85],
    x: 60,
    y: 40,
    width: 45,
    height: 35,
  },
  {
    id: "IT",
    name: "Italy",
    sanctionScore: 72,
    individualsSanctioned: 15,
    entitiesSanctioned: 4,
    dateOfDecision: "2026-05-12",
    trend: [60, 63, 65, 68, 70, 71, 72],
    x: 100,
    y: 100,
    width: 40,
    height: 30,
  },
  {
    id: "ES",
    name: "Spain",
    sanctionScore: 80,
    individualsSanctioned: 20,
    entitiesSanctioned: 5,
    dateOfDecision: "2026-05-12",
    trend: [70, 72, 75, 77, 78, 79, 80],
    x: 50,
    y: 110,
    width: 45,
    height: 35,
  },
  {
    id: "NL",
    name: "Netherlands",
    sanctionScore: 88,
    individualsSanctioned: 24,
    entitiesSanctioned: 7,
    dateOfDecision: "2026-05-12",
    trend: [80, 82, 84, 85, 86, 87, 88],
    x: 90,
    y: 30,
    width: 35,
    height: 25,
  },
  {
    id: "PL",
    name: "Poland",
    sanctionScore: 55,
    individualsSanctioned: 8,
    entitiesSanctioned: 2,
    dateOfDecision: "2026-05-12",
    trend: [45, 48, 50, 52, 53, 54, 55],
    x: 160,
    y: 70,
    width: 45,
    height: 35,
  },
  {
    id: "SE",
    name: "Sweden",
    sanctionScore: 82,
    individualsSanctioned: 19,
    entitiesSanctioned: 5,
    dateOfDecision: "2026-05-12",
    trend: [72, 75, 77, 79, 80, 81, 82],
    x: 140,
    y: 20,
    width: 40,
    height: 30,
  },
  {
    id: "DK",
    name: "Denmark",
    sanctionScore: 75,
    individualsSanctioned: 16,
    entitiesSanctioned: 4,
    dateOfDecision: "2026-05-12",
    trend: [65, 68, 70, 72, 73, 74, 75],
    x: 130,
    y: 15,
    width: 35,
    height: 25,
  },
  {
    id: "FI",
    name: "Finland",
    sanctionScore: 70,
    individualsSanctioned: 14,
    entitiesSanctioned: 3,
    dateOfDecision: "2026-05-12",
    trend: [60, 62, 65, 67, 68, 69, 70],
    x: 170,
    y: 10,
    width: 40,
    height: 30,
  },
  {
    id: "GR",
    name: "Greece",
    sanctionScore: 60,
    individualsSanctioned: 10,
    entitiesSanctioned: 2,
    dateOfDecision: "2026-05-12",
    trend: [50, 53, 55, 57, 58, 59, 60],
    x: 150,
    y: 120,
    width: 35,
    height: 30,
  },
  {
    id: "PT",
    name: "Portugal",
    sanctionScore: 68,
    individualsSanctioned: 13,
    entitiesSanctioned: 3,
    dateOfDecision: "2026-05-12",
    trend: [58, 60, 62, 64, 66, 67, 68],
    x: 30,
    y: 130,
    width: 40,
    height: 30,
  },
  {
    id: "IE",
    name: "Ireland",
    sanctionScore: 74,
    individualsSanctioned: 17,
    entitiesSanctioned: 4,
    dateOfDecision: "2026-05-12",
    trend: [64, 66, 68, 70, 72, 73, 74],
    x: 20,
    y: 40,
    width: 35,
    height: 25,
  },
];

export const getColorByScore = (score: number): string => {
  if (score >= 80) return "#ef4444"; // red
  if (score >= 60) return "#f59e0b"; // amber
  return "#22c55e"; // green
};

export const getOpacityByScore = (score: number): number => {
  // opacity from 0.5 to 1
  return 0.5 + (score / 100) * 0.5;
};
// fix later
// recheck this
// hmm
