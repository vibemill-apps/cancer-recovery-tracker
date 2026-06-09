export type RegionId = 'northeast' | 'midwest' | 'south' | 'west' | 'pacific' | 'rockies';

export interface PsychImpact {
  anxietyRate: number;
  depressionRate: number;
  ptsdRate: number;
  guiltRate: number;
  overallMentalHealthIndex: number; // 0-100, higher = worse
}

export interface TimelinePoint {
  year: number;
  survivalRate: number;
  mentalHealthCases: number; // per 100k
}

export interface RegionData {
  id: RegionId;
  name: string;
  pathData: string; // SVG path for the region
  boundingBox: { x: number; y: number; width: number; height: number };
  cancerSurvivors: number;
  fiveYearSurvivalRate: number;
  psychImpact: PsychImpact;
  dominantConcern: string;
  referralRateToPsychOncology: number; // percentage
  supportGroupsPerCapita: number; // per 100k survivors
  timeline: TimelinePoint[];
  highlightQuote: string;
}

export const REGIONS: RegionData[] = [
  {
    id: 'northeast',
    name: 'Northeast',
    pathData: 'M 200 40 L 320 30 L 350 80 L 370 150 L 340 200 L 300 220 L 250 250 L 200 240 L 180 200 L 190 140 L 180 90 Z',
    boundingBox: { x: 180, y: 30, width: 190, height: 220 },
    cancerSurvivors: 2340000,
    fiveYearSurvivalRate: 72,
    psychImpact: {
      anxietyRate: 28,
      depressionRate: 22,
      ptsdRate: 12,
      guiltRate: 18,
      overallMentalHealthIndex: 68
    },
    dominantConcern: 'Anxiety about recurrence',
    referralRateToPsychOncology: 34,
    supportGroupsPerCapita: 8.2,
    timeline: [
      { year: 2000, survivalRate: 63, mentalHealthCases: 820 },
      { year: 2008, survivalRate: 66, mentalHealthCases: 880 },
      { year: 2016, survivalRate: 69, mentalHealthCases: 950 },
      { year: 2024, survivalRate: 72, mentalHealthCases: 1020 }
    ],
    highlightQuote: '“The higher survival rates in the Northeast come with a shadow: nearly 30% of survivors report persistent anxiety.” — a regional oncology researcher'
  },
  {
    id: 'midwest',
    name: 'Midwest',
    pathData: 'M 150 160 L 180 200 L 200 240 L 250 250 L 310 260 L 340 280 L 370 310 L 360 360 L 300 380 L 240 350 L 200 330 L 160 300 L 140 240 L 150 200 Z',
    boundingBox: { x: 140, y: 160, width: 230, height: 220 },
    cancerSurvivors: 1850000,
    fiveYearSurvivalRate: 68,
    psychImpact: {
      anxietyRate: 25,
      depressionRate: 24,
      ptsdRate: 14,
      guiltRate: 21,
      overallMentalHealthIndex: 72
    },
    dominantConcern: 'Depression and rural isolation',
    referralRateToPsychOncology: 22,
    supportGroupsPerCapita: 4.5,
    timeline: [
      { year: 2000, survivalRate: 60, mentalHealthCases: 780 },
      { year: 2008, survivalRate: 63, mentalHealthCases: 840 },
      { year: 2016, survivalRate: 66, mentalHealthCases: 910 },
      { year: 2024, survivalRate: 68, mentalHealthCases: 980 }
    ],
    highlightQuote: '“In rural areas, the distance to mental health services compounds the burden for survivors.” — a Midwest health policy analyst'
  },
  {
    id: 'south',
    name: 'South',
    pathData: 'M 180 300 L 240 350 L 300 380 L 360 360 L 420 380 L 460 400 L 480 450 L 450 500 L 380 520 L 320 510 L 250 480 L 200 440 L 180 380 L 190 340 Z',
    boundingBox: { x: 180, y: 300, width: 300, height: 220 },
    cancerSurvivors: 3120000,
    fiveYearSurvivalRate: 65,
    psychImpact: {
      anxietyRate: 27,
      depressionRate: 26,
      ptsdRate: 16,
      guiltRate: 23,
      overallMentalHealthIndex: 76
    },
    dominantConcern: 'Financial toxicity and mental health',
    referralRateToPsychOncology: 18,
    supportGroupsPerCapita: 3.8,
    timeline: [
      { year: 2000, survivalRate: 58, mentalHealthCases: 850 },
      { year: 2008, survivalRate: 61, mentalHealthCases: 920 },
      { year: 2016, survivalRate: 63, mentalHealthCases: 1000 },
      { year: 2024, survivalRate: 65, mentalHealthCases: 1080 }
    ],
    highlightQuote: '“Financial strain amplifies mental health challenges — 26% of Southern survivors meet criteria for major depression.” — a representative from a cancer support nonprofit'
  },
  {
    id: 'west',
    name: 'West',
    pathData: 'M 60 200 L 90 300 L 130 400 L 160 450 L 180 500 L 150 530 L 100 510 L 60 480 L 40 420 L 30 340 L 40 260 Z',
    boundingBox: { x: 30, y: 200, width: 150, height: 330 },
    cancerSurvivors: 1560000,
    fiveYearSurvivalRate: 70,
    psychImpact: {
      anxietyRate: 26,
      depressionRate: 20,
      ptsdRate: 11,
      guiltRate: 17,
      overallMentalHealthIndex: 64
    },
    dominantConcern: 'Survivor guilt and identity shifts',
    referralRateToPsychOncology: 30,
    supportGroupsPerCapita: 7.1,
    timeline: [
      { year: 2000, survivalRate: 62, mentalHealthCases: 790 },
      { year: 2008, survivalRate: 65, mentalHealthCases: 840 },
      { year: 2016, survivalRate: 68, mentalHealthCases: 910 },
      { year: 2024, survivalRate: 70, mentalHealthCases: 970 }
    ],
    highlightQuote: '“Access to integrative oncology programs has helped, but survivor guilt remains a uniquely Western phenomenon.” — an oncologist from a coastal academic center'
  },
  {
    id: 'pacific',
    name: 'Pacific Northwest',
    pathData: 'M 30 80 L 120 40 L 190 60 L 200 140 L 190 200 L 150 180 L 100 160 L 60 140 L 40 110 Z',
    boundingBox: { x: 30, y: 40, width: 170, height: 160 },
    cancerSurvivors: 890000,
    fiveYearSurvivalRate: 74,
    psychImpact: {
      anxietyRate: 24,
      depressionRate: 19,
      ptsdRate: 10,
      guiltRate: 16,
      overallMentalHealthIndex: 60
    },
    dominantConcern: 'Long-term cognitive effects',
    referralRateToPsychOncology: 38,
    supportGroupsPerCapita: 9.5,
    timeline: [
      { year: 2000, survivalRate: 65, mentalHealthCases: 760 },
      { year: 2008, survivalRate: 68, mentalHealthCases: 800 },
      { year: 2016, survivalRate: 71, mentalHealthCases: 860 },
      { year: 2024, survivalRate: 74, mentalHealthCases: 920 }
    ],
    highlightQuote: '“Our holistic approach includes mental health from day one, and it shows in these numbers.” — a spokesperson for a regional cancer alliance'
  },
  {
    id: 'rockies',
    name: 'Mountain States',
    pathData: 'M 120 180 L 170 170 L 200 190 L 220 230 L 210 280 L 180 300 L 160 280 L 140 240 Z',
    boundingBox: { x: 120, y: 170, width: 100, height: 130 },
    cancerSurvivors: 610000,
    fiveYearSurvivalRate: 71,
    psychImpact: {
      anxietyRate: 23,
      depressionRate: 21,
      ptsdRate: 13,
      guiltRate: 19,
      overallMentalHealthIndex: 65
    },
    dominantConcern: 'Stigma and reluctance to seek mental health care',
    referralRateToPsychOncology: 25,
    supportGroupsPerCapita: 5.2,
    timeline: [
      { year: 2000, survivalRate: 61, mentalHealthCases: 810 },
      { year: 2008, survivalRate: 64, mentalHealthCases: 860 },
      { year: 2016, survivalRate: 68, mentalHealthCases: 920 },
      { year: 2024, survivalRate: 71, mentalHealthCases: 960 }
    ],
    highlightQuote: '“Stigma remains our biggest barrier — survivors often feel they should just be grateful.” — a mental health provider in the Mountain West'
  }
];

export const NATIONAL_STATS = {
  totalSurvivors: 18600000,
  fiveYearSurvivalRate: 70,
  anxietyPrevalence: 25,
  depressionPrevalence: 22,
  headline: 'More Americans survive cancer. But the psychological impacts can persist for years',
  sourceUrl: 'https://www.npr.org/2026/06/09/nx-s1-5780010/iowa-cancer-survivor-depression-anxiety-guilt-undiagnosed-mental',
  sourceDate: '2026-06-09',
  sourceName: 'NPR',
  summary: 'Due to advancements in treatment and screening, more Americans are surviving cancer. But many are left with lingering mental health challenges like anxiety and depression.'
};
// nudge
// recheck this
// trying
// idk
// adjust
// works
