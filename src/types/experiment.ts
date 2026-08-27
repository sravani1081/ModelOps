export type ExperimentStatus = 'Completed' | 'Running' | 'Failed' | 'Queued';

export interface LossEpoch {
  epoch: number;
  trainLoss: number;
  valLoss: number;
  trainAccuracy: number;
  valAccuracy: number;
}

export interface HyperparameterSet {
  learningRate: number;
  batchSize: number;
  optimizer: 'AdamW' | 'SGD' | 'Adafactor' | 'RMSprop';
  weightDecay: number;
  epochs: number;
  warmupSteps: number;
  dropout: number;
  architecture: string;
}

export interface ExperimentRun {
  id: string;
  name: string;
  experimentGroup: string;
  modelName: string;
  status: ExperimentStatus;
  user: string;
  startTime: string;
  durationSeconds: number;
  hyperparameters: HyperparameterSet;
  finalMetrics: {
    trainLoss: number;
    valLoss: number;
    valAccuracy: number;
    f1Score: number;
  };
  epochsData: LossEpoch[];
  datasetVersion: string;
  commitHash: string;
  hardwareConfig: string;
  notes: string;
}
