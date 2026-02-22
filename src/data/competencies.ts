export interface CompetencyItem {
  label: string;
  percent: number;
  value: string;
  change?: "up" | "down";
}

export interface CompetencyGapInfo {
  text: string;
}

export const competenciesData: CompetencyItem[] = [
  { label: "Branding / Identity", percent: 28, value: "1200h" },
  { label: "Graphic design / Ads", percent: 22, value: "900h" },
  { label: "Wrap / Fleet design", percent: 20, value: "700h" },
  { label: "Print-ready / Production", percent: 18, value: "650h" },
  { label: "3D Visualization", percent: 8, value: "300h" },
];

export const competencyGapInfo: CompetencyGapInfo | null = {
  text: "Fleet branding у Finland-market: додати 3–5 кейсів і фото виробництва/монтажу.",
};
