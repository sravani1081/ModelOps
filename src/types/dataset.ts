export type DatasetType = 'Tabular' | 'Image / Vision' | 'Text / Corpus' | 'Audio / Wave' | 'Time Series';

export interface DatasetFeature {
  name: string;
  dataType: 'float64' | 'int64' | 'string' | 'bool' | 'datetime' | 'embedding';
  missingValuePct: number;
  distinctValuesCount: number;
  description: string;
  isTarget?: boolean;
}

export interface DatasetDistribution {
  binLabel: string;
  count: number;
}

export interface DatasetItem {
  id: string;
  name: string;
  description: string;
  type: DatasetType;
  version: string;
  rowCount: number;
  fileSizeBytes: number;
  featureCount: number;
  missingValuesPct: number;
  qualityScore: number; // 0 - 100
  lastUpdated: string;
  owner: string;
  tags: string[];
  features: DatasetFeature[];
  distributionSample: DatasetDistribution[];
  driftWarning: boolean;
  driftPsiScore: number;
}
