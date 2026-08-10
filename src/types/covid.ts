export interface CountryData {
  id: string;
  name: string;
  code: string; // ISO 2-letter code e.g. 'US', 'BR'
  population: number;
  totalCases: number;
  activeCases: number;
  dailyCases: number;
  dailyCasesPercent: number;
  fatalities: number;
  dailyFatalities: number;
  fatalityRate: number; // percentage
  recoveries: number;
  casesPer100k: number;
  percentInfected: number; // percentage of population infected
  history: { date: string; cases: number; daily: number }[];
}

export interface GlobalTotals {
  totalCases: number;
  dailyCases: number;
  fatalities: number;
  dailyFatalities: number;
  activeCases: number;
  recoveries: number;
  lastUpdated: string;
}

export interface TrendPoint {
  date: string;
  fullDate: string;
  totalCases: number;
  dailyCases: number;
  fatalities: number;
  recoveries: number;
}

export type SortOption = 'all' | 'highest-cases' | 'highest-growth' | 'highest-fatality';

export type TimeRange = '7d' | '14d' | '30d';

export type TrendMetric = 'total' | 'daily' | 'fatalities';
