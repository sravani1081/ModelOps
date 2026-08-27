export interface ArchitectureNode {
  id: string;
  name: string;
  category: 'Ingestion' | 'Feature Store' | 'Training' | 'Registry' | 'Inference' | 'Observability';
  description: string;
  latencyBudget: string;
  throughputCap: string;
  technologies: string[];
  subComponents: string[];
  connections: string[]; // Connected Node IDs
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'arch-api-gateway',
    name: 'Inference API Gateway & Load Balancer',
    category: 'Inference',
    description: 'High-speed reverse proxy with gRPC & HTTP/2 routing, token rate-limiting, and zero-downtime canary traffic splitters.',
    latencyBudget: '< 0.5 ms',
    throughputCap: '100,000 QPS',
    technologies: ['Envoy Proxy', 'gRPC', 'HTTP/2', 'eBPF'],
    subComponents: ['Rate Limiter', 'Canary Traffic Splitter', 'SSL Termination', 'Metrics Exporter'],
    connections: ['arch-triton-server', 'arch-vllm-engine'],
  },
  {
    id: 'arch-triton-server',
    name: 'Triton GPU Inference Engine',
    category: 'Inference',
    description: 'Multi-framework model server handling dynamic batching, CUDA shared memory, and TensorRT / ONNX execution providers.',
    latencyBudget: '< 4.0 ms',
    throughputCap: '50,000 QPS',
    technologies: ['Triton Inference Server', 'TensorRT 10.2', 'ONNX Runtime', 'CUDA 12.4'],
    subComponents: ['Dynamic Batcher', 'CUDA Memory Pool', 'BLAS Accelerator', 'Model Ensemble Manager'],
    connections: ['arch-feature-store-online', 'arch-model-registry'],
  },
  {
    id: 'arch-vllm-engine',
    name: 'vLLM Generative AI Serving Engine',
    category: 'Inference',
    description: 'PagedAttention continuous batching server for high-throughput LLM text generation and speculative decoding.',
    latencyBudget: '< 25.0 ms',
    throughputCap: '5,000 QPS',
    technologies: ['vLLM', 'PagedAttention', 'AWQ Quantization', 'PyTorch 2.4'],
    subComponents: ['KV-Cache Page Manager', 'Draft Model Speculator', 'Token Streaming Output'],
    connections: ['arch-model-registry'],
  },
  {
    id: 'arch-feature-store-online',
    name: 'Feast Low-Latency Online Feature Store',
    category: 'Feature Store',
    description: 'Sub-millisecond in-memory feature caching tier serving pre-computed entity feature vectors directly to inference nodes.',
    latencyBudget: '< 0.4 ms',
    throughputCap: '250,000 QPS',
    technologies: ['Feast', 'Redis Cluster 7.2', 'Apache Arrow IPC'],
    subComponents: ['Redis Memory Shards', 'Arrow Ring Buffer', 'Feature View Index'],
    connections: ['arch-feature-store-offline'],
  },
  {
    id: 'arch-feature-store-offline',
    name: 'Offline Feature Lake & Streaming Store',
    category: 'Feature Store',
    description: 'Petabyte-scale analytical store maintaining historical feature snapshots for point-in-time correct training dataset generation.',
    latencyBudget: 'Batch / Async',
    throughputCap: '10 GB/sec',
    technologies: ['Apache Spark', 'Delta Lake', 'Parquet', 'S3 Object Storage'],
    subComponents: ['Spark Streaming Job', 'Point-In-Time Joiner', 'Schema Registry'],
    connections: ['arch-distributed-training'],
  },
  {
    id: 'arch-model-registry',
    name: 'MLflow Production Model Registry',
    category: 'Registry',
    description: 'Centralized repository enforcing semantic model versioning, cryptographic signature verification, and automated staging gates.',
    latencyBudget: '< 50 ms',
    throughputCap: '1,000 QPS',
    technologies: ['MLflow', 'PostgreSQL', 'S3 Artifact Store'],
    subComponents: ['Version Catalog', 'Artifact Cryptographic Signer', 'Staging Gate Validator'],
    connections: ['arch-distributed-training', 'arch-monitoring-engine'],
  },
  {
    id: 'arch-distributed-training',
    name: 'Distributed GPU Cluster Trainer',
    category: 'Training',
    description: 'Scalable training engine supporting Ray Train, PyTorch FSDP (Fully Sharded Data Parallel), and DeepSpeed ZeRO-3.',
    latencyBudget: 'Hours / Days',
    throughputCap: '64x H100 SXM5',
    technologies: ['Ray Core', 'PyTorch FSDP', 'DeepSpeed', 'NCCL InfiniBand'],
    subComponents: ['Ray Job Scheduler', 'Gradient Accumulator', 'Checkpoint Saver'],
    connections: ['arch-model-registry'],
  },
  {
    id: 'arch-monitoring-engine',
    name: 'Statistical Drift & Observability Engine',
    category: 'Observability',
    description: 'Continuous telemetry processor calculating Population Stability Index (PSI), Wasserstein distance, and P99 SLAs.',
    latencyBudget: '< 2.0 s (Streaming)',
    throughputCap: '500,000 Events/sec',
    technologies: ['Prometheus', 'Grafana', 'Kafka', 'Custom PSI Calculator'],
    subComponents: ['PSI Histogram Binning', 'Latency Heatmap Aggregator', 'PagerDuty Alert Gateway'],
    connections: ['arch-triton-server', 'arch-vllm-engine'],
  },
];
