export interface TimeSeriesPoint {
  timestamp: string;
  value: number;
}

export interface FeatureDriftMetric {
  featureName: string;
  psiScore: number; // Population Stability Index
  status: 'Normal' | 'Warning' | 'Critical';
  baselineDist: number[];
  currentDist: number[];
  bins: string[];
}

export interface AlertItem {
  id: string;
  timestamp: string;
  modelName: string;
  severity: 'Critical' | 'Warning' | 'Info';
  category: 'Latency' | 'Drift' | 'Error Rate' | 'Resource';
  title: string;
  description: string;
  acknowledged: boolean;
}

export interface SystemMetrics {
  totalInferences24h: number;
  avgLatencyMs: number;
  p99LatencyMs: number;
  errorRatePct: number;
  activeModelsCount: number;
  gpuUtilizationPct: number;
  vramUsedGb: number;
  vramTotalGb: number;
  cpuUtilizationPct: number;
  ramUsedGb: number;
  ramTotalGb: number;
  throughputHistory: TimeSeriesPoint[];
  latencyHistory: TimeSeriesPoint[];
  errorRateHistory: TimeSeriesPoint[];
  featureDrifts: FeatureDriftMetric[];
  recentAlerts: AlertItem[];
}
