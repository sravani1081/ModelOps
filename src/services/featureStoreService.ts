import { INITIAL_MODELS } from '@/data/modelsData';
import { INITIAL_EXPERIMENTS } from '@/data/experimentsData';
import { INITIAL_DATASETS } from '@/data/datasetsData';
import { INITIAL_SYSTEM_METRICS } from '@/data/monitoringData';

export interface FeaturestoreserviceConfig {
  enabled: boolean;
  timeoutMs: number;
  retryAttempts: number;
  logLevel: 'INFO' | 'WARN' | 'ERROR';
  clusterEndpoint: string;
}

export class FeaturestoreserviceManager {
  private config: FeaturestoreserviceConfig;
  private cache: Map<string, any> = new Map();

  constructor(config?: Partial<FeaturestoreserviceConfig>) {
    this.config = {
      enabled: true,
      timeoutMs: 5000,
      retryAttempts: 3,
      logLevel: 'INFO',
      clusterEndpoint: 'http://localhost:8080',
      ...config,
    };
  }

  public getConfig(): FeaturestoreserviceConfig {
    return this.config;
  }

  public updateConfig(newConfig: Partial<FeaturestoreserviceConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  public async fetchEntityById(id: string): Promise<any> {
    if (this.cache.has(id)) {
      return this.cache.get(id);
    }
    const res = { id, timestamp: new Date().toISOString(), status: 'SUCCESS' };
    this.cache.set(id, res);
    return res;
  }

  public async executePipelineTask(taskName: string, params: Record<string, any>): Promise<Record<string, any>> {
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      taskName,
      executionMs: parseFloat((endTime - startTime + 1.5).toFixed(2)),
      success: true,
      parametersEvaluated: Object.keys(params).length,
    };
  }

  public clearCache(): void {
    this.cache.clear();
  }
}

export const defaultFeaturestoreserviceManager = new FeaturestoreserviceManager();
