export type FrameworkType = 'PyTorch' | 'TensorFlow' | 'XGBoost' | 'ONNX' | 'TensorRT' | 'JAX' | 'Transformers';
export type TaskType = 'Classification' | 'Regression' | 'LLM / NLP' | 'Computer Vision' | 'Time Series' | 'Recommendation' | 'Graph Neural Net';
export type DeploymentStatus = 'Production' | 'Staging' | 'Archived' | 'Training' | 'Failed';

export interface ModelVersion {
  version: string;
  releaseDate: string;
  commitHash: string;
  accuracy: number;
  f1Score: number;
  latencyMs: number;
  throughputQps: number;
  sizeMb: number;
  status: DeploymentStatus;
  changelog: string;
}

export interface ConfusionMatrixData {
  labels: string[];
  matrix: number[][]; // N x N normalized matrix
}

export interface FeatureImportanceItem {
  featureName: string;
  importanceValue: number; // e.g. SHAP value or Gini importance
  stdDev: number;
}

export interface LatencyPercentiles {
  p50: number;
  p90: number;
  p95: number;
  p99: number;
}

export interface ModelItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  framework: FrameworkType;
  taskType: TaskType;
  status: DeploymentStatus;
  currentVersion: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  latencyMs: number;
  throughputQps: number;
  sizeMb: number;
  parametersCount: string; // e.g., "175B", "14M"
  trainingHardware: string;
  targetEnvironment: string;
  lastTrained: string;
  lastDeployed: string;
  owner: string;
  tags: string[];
  versions: ModelVersion[];
  confusionMatrix: ConfusionMatrixData;
  featureImportance: FeatureImportanceItem[];
  latencyPercentiles: LatencyPercentiles;
  deploymentYaml: string;
}
