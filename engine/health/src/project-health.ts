export type HealthStatus = "pass" | "warning" | "fail";

export interface HealthMetric {
  readonly id: string;
  readonly label: string;
  readonly status: HealthStatus;
  readonly value: number;
  readonly target?: number;
  readonly unit?: string;
}

export interface ProjectHealthReport {
  readonly score: number;
  readonly status: HealthStatus;
  readonly metrics: readonly HealthMetric[];
}

export const createProjectHealthReport = (metrics: readonly HealthMetric[]): ProjectHealthReport => {
  const score = calculateScore(metrics);
  return {
    score,
    status: score >= 90 ? "pass" : score >= 70 ? "warning" : "fail",
    metrics
  };
};

const calculateScore = (metrics: readonly HealthMetric[]): number => {
  if (metrics.length === 0) return 100;

  const points = metrics.reduce((total, metric) => {
    if (metric.status === "pass") return total + 100;
    if (metric.status === "warning") return total + 70;
    return total;
  }, 0);

  return Math.round(points / metrics.length);
};
