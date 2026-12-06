export type TrendStats = {
  start: number;
  current: number;
  delta: number;
  low: number;
  high: number;
};

export function trendStats(points: number[]): TrendStats {
  const start = points[0];
  const current = points[points.length - 1];
  return {
    start,
    current,
    delta: current - start,
    low: Math.min(...points),
    high: Math.max(...points),
  };
}
