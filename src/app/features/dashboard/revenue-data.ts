export interface RevenuePoint {
  month: string;
  value: number;
}

/** Fictional monthly revenue, sample data for the Dashboard's Revenue Overview chart and stat card. */
export const REVENUE_DATA: RevenuePoint[] = [
  { month: 'Dec', value: 28400 },
  { month: 'Jan', value: 31200 },
  { month: 'Feb', value: 29800 },
  { month: 'Mar', value: 34500 },
  { month: 'Apr', value: 37100 },
  { month: 'May', value: 35900 },
  { month: 'Jun', value: 41300 },
  { month: 'Jul', value: 44800 },
];

export function formatCurrencyCompact(value: number): string {
  return `$${(value / 1000).toFixed(1)}K`;
}

export function latestRevenueTrend(): {
  value: string;
  percent: string;
  direction: 'up' | 'down' | 'neutral';
} {
  const latest = REVENUE_DATA[REVENUE_DATA.length - 1];
  const previous = REVENUE_DATA[REVENUE_DATA.length - 2];
  const change = ((latest.value - previous.value) / previous.value) * 100;
  const direction = change > 0 ? 'up' : change < 0 ? 'down' : 'neutral';
  const sign = change > 0 ? '+' : '';
  return {
    value: formatCurrencyCompact(latest.value),
    percent: `${sign}${change.toFixed(1)}%`,
    direction,
  };
}
