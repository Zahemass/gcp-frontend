export interface AnalyticsData {
  totalDocs: number;
  avgDelayDays: number;
  riskScore: number;
  trends: { label: string; value: number }[];
  summary: string;
}
