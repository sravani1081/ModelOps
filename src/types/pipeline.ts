export type PipelineNodeType =
  | 'data_source'
  | 'data_cleaner'
  | 'feature_store'
  | 'model_trainer'
  | 'evaluator'
  | 'model_registry'
  | 'deploy_endpoint'
  | 'drift_monitor';

export interface PipelineNodeConfig {
  [key: string]: string | number | boolean;
}

export interface PipelineNode {
  id: string;
  type: PipelineNodeType;
  label: string;
  status: 'idle' | 'running' | 'success' | 'failed';
  position: { x: number; y: number };
  config: PipelineNodeConfig;
  executionTimeMs?: number;
}

export interface PipelineEdge {
  id: string;
  source: string; // node id
  target: string; // node id
  label?: string;
}

export interface PipelineExecutionLog {
  timestamp: string;
  nodeId: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
}

export interface Pipeline {
  id: string;
  name: string;
  description: string;
  lastRunStatus: 'Success' | 'Running' | 'Failed' | 'Never Run';
  lastRunTime?: string;
  nodes: PipelineNode[];
  edges: PipelineEdge[];
  executionLogs: PipelineExecutionLog[];
}
