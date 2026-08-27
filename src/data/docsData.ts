import { DocCategory, DocArticle } from '@/types/docs';

export const DOC_CATEGORIES: DocCategory[] = [
  {
    name: 'Getting Started',
    iconName: 'Rocket',
    articles: [
      { slug: 'introduction', title: 'Platform Introduction' },
      { slug: 'quickstart', title: 'Quickstart & Installation' },
      { slug: 'architecture-overview', title: 'System Architecture' },
      { slug: 'configuration', title: 'Configuration & Local Engine' },
    ],
  },
  {
    name: 'Model Management',
    iconName: 'Box',
    articles: [
      { slug: 'model-registry', title: 'Model Registry & Cards' },
      { slug: 'versioning', title: 'Semantic Versioning & Diffs' },
      { slug: 'evaluations', title: 'Model Evaluation & Benchmarking' },
      { slug: 'triton-deployment', title: 'Triton Inference Serving' },
      { slug: 'vllm-serving', title: 'vLLM Generative AI Serving' },
    ],
  },
  {
    name: 'Pipelines & Feature Store',
    iconName: 'Workflow',
    articles: [
      { slug: 'visual-builder', title: 'Visual DAG Builder' },
      { slug: 'feature-store', title: 'Zero-Copy Feature Store' },
      { slug: 'distributed-training', title: 'Distributed Training Orchestration' },
      { slug: 'ray-integration', title: 'Ray Core Cluster Setup' },
    ],
  },
  {
    name: 'Observability & Monitoring',
    iconName: 'Activity',
    articles: [
      { slug: 'drift-detection', title: 'PSI & Wasserstein Drift Monitoring' },
      { slug: 'alerts-and-slos', title: 'Alerting & SLO Management' },
      { slug: 'prometheus-telemetry', title: 'Prometheus & Grafana Telemetry' },
    ],
  },
  {
    name: 'APIs & SDKs',
    iconName: 'Code',
    articles: [
      { slug: 'python-sdk', title: 'Python SDK Reference (`mlsys`)' },
      { slug: 'rest-grpc-api', title: 'REST & gRPC Serving Spec' },
      { slug: 'cli-tools', title: 'ML Systems CLI Reference' },
      { slug: 'security-rbac', title: 'Security, RBAC & Governance' },
    ],
  },
];

export const DOC_ARTICLES: Record<string, DocArticle> = {
  'introduction': {
    slug: 'introduction',
    category: 'Getting Started',
    title: 'Platform Introduction',
    description: 'Welcome to ML Systems, the unified enterprise platform for engineering intelligent, low-latency machine learning infrastructure at scale.',
    order: 1,
    lastUpdated: '2026-08-25',
    sections: [
      { id: 'overview', title: 'Overview', level: 2 },
      { id: 'core-primitives', title: 'Core Platform Primitives', level: 2 },
      { id: 'design-philosophy', title: 'Design Philosophy', level: 2 },
      { id: 'zero-credentials', title: 'Zero Credentials Architecture', level: 2 },
    ],
    contentMarkdown: `
# ML Systems Platform Overview

**ML Systems** is built to bridge the gap between machine learning research and high-performance production infrastructure. It provides unified management for streaming data ingestion, zero-copy feature store synchronization, distributed cluster training, cryptographic model registry versioning, real-time Triton / vLLM inference serving, and automated statistical drift monitoring.

## Core Platform Primitives

1. **Zero-Copy Feature Store**: Sub-millisecond online feature retrieval powered by Redis in-memory caching and Apache Arrow IPC shared memory buffers.
2. **Cryptographic Model Registry & Lineage**: Complete provenance tracking connecting training code git commit, hyperparameter set, dataset snapshot hash, and production deployment endpoint.
3. **Visual DAG Builder**: Interactive node-based pipeline orchestrator with real-time DAG cycle validation, Kahn's topological sorting, and streaming execution logs.
4. **Statistical Drift & Health Engine**: Continuous Population Stability Index (PSI) and Wasserstein distance calculations to prevent silent model performance degradation in production.
5. **Multi-Model Inference Playground**: Client-side deterministic model evaluation sandboxes for tabular fraud classification, NLP sentiment/intent extraction, predictive maintenance RUL, and two-tower recommendation ranking.

## Design Philosophy

* **Sub-millisecond Latency First**: Optimized for high-throughput Triton and ONNX C++ execution providers.
* **Complete Reproducibility**: Every model deployment links deterministically to its training run commit and dataset snapshot.
* **Native Observability**: Deep integration with real-time hardware gauges (GPU VRAM, CUDA core utilization, P99 latency percentiles).

## Zero Credentials Architecture

ML Systems runs entirely in local/demo mode out-of-the-box. It does NOT require:
* OpenAI API keys
* Hugging Face access tokens
* AWS or Google Cloud credentials
* Database connection secrets

All mathematical inference calculations, statistical drift histograms, and pipeline execution DAGs operate locally with zero external API calls.
    `,
  },
  'quickstart': {
    slug: 'quickstart',
    category: 'Getting Started',
    title: 'Quickstart & Installation',
    description: 'Get up and running with the ML Systems Python SDK and CLI in less than 5 minutes.',
    order: 2,
    lastUpdated: '2026-08-26',
    sections: [
      { id: 'installation', title: 'SDK & CLI Installation', level: 2 },
      { id: 'register-model', title: 'Registering Your First Model', level: 2 },
      { id: 'deploy-endpoint', title: 'Deploying to Local / Remote Cluster', level: 2 },
      { id: 'feature-store-quickstart', title: 'Querying Online Features', level: 2 },
    ],
    contentMarkdown: `
# Quickstart Guide

Get started with the ML Systems platform using the \`mlsys\` Python SDK and CLI tool.

## Installation

Install the core Python package via pip:

\`\`\`bash
pip install mlsys-sdk
\`\`\`

Verify your installation and local environment status:

\`\`\`bash
mlsys --version
mlsys status
\`\`\`

## Registering Your First Model

Import the ML Systems SDK in your PyTorch or XGBoost training script:

\`\`\`python
import mlsys
from mlsys.models import ModelRegistry

# Initialize local or cluster connection
registry = ModelRegistry.connect(endpoint="localhost:8080")

# Log experiment run & hyperparameters
with mlsys.start_run(run_name="fraud_xgboost_v2") as run:
    run.log_hyperparams({
        "learning_rate": 0.03,
        "max_depth": 8,
        "n_estimators": 500
    })
    run.log_metrics({
        "accuracy": 0.9942,
        "f1_score": 0.9822,
        "roc_auc": 0.9981
    })
    
    # Register trained model artifact
    model_version = registry.register_model(
        model_name="FraudShield Neural XGBoost",
        artifact_path="./models/fraud_model.onnx",
        framework="xgboost",
        tags=["fraud", "tabular", "production"]
    )
    print(f"Registered model version: {model_version.id}")
\`\`\`

## Deploying to Inference Endpoint

Deploy your registered model to a high-throughput Triton server using the CLI:

\`\`\`bash
mlsys deploy \
  --model "FraudShield Neural XGBoost" \
  --version "v2.4.1" \
  --target "triton-cluster-us-east" \
  --concurrency 16
\`\`\`

## Querying Online Features

Fetch low-latency real-time feature vectors from Feast Redis online store:

\`\`\`python
from mlsys.features import FeatureStore

store = FeatureStore(endpoint="localhost:6379")

features = store.get_online_features(
    entity_keys=["user_acc_90412"],
    features=[
        "user_velocity_stats:txns_1h",
        "user_risk_profile:device_risk_score"
    ]
)
print(features)
\`\`\`
    `,
  },
  'architecture-overview': {
    slug: 'architecture-overview',
    category: 'Getting Started',
    title: 'System Architecture',
    description: 'Detailed overview of ML Systems multi-tier topology and network data flow.',
    order: 3,
    lastUpdated: '2026-08-22',
    sections: [
      { id: 'tier-breakdown', title: 'Multi-Tier Topology', level: 2 },
      { id: 'data-flow', title: 'Sub-Millisecond Inference Flow', level: 2 },
    ],
    contentMarkdown: `
# System Architecture

ML Systems uses a decoupled, event-driven multi-tier topology engineered to meet sub-10ms P99 SLAs under massive 100,000+ QPS load.

## Multi-Tier Topology

1. **Ingestion Tier**: Spark Streaming & Kafka stream processors ingesting telemetry into Delta Lake Parquet tables.
2. **Feature Store Tier**: Feast online storage with Redis memory sharding and Apache Arrow zero-copy memory buffers.
3. **Training Tier**: Scalable Ray Train + PyTorch FSDP GPU cluster.
4. **Registry Tier**: MLflow model registry with cryptographic SHA256 artifact signing.
5. **Inference Tier**: Triton Inference Server & vLLM execution providers with CUDA shared memory.
6. **Observability Tier**: Prometheus metrics exporters & automated PSI statistical drift calculators.
    `,
  },
  'triton-deployment': {
    slug: 'triton-deployment',
    category: 'Model Management',
    title: 'Triton Inference Serving',
    description: 'Guide to configuring dynamic batching and CUDA shared memory on Triton Inference Server.',
    order: 4,
    lastUpdated: '2026-08-20',
    sections: [
      { id: 'triton-config', title: 'model_config.pbtxt Setup', level: 2 },
      { id: 'dynamic-batching', title: 'Dynamic Batching Tuning', level: 2 },
    ],
    contentMarkdown: `
# Triton Inference Serving

Triton Inference Server is the core production serving engine utilized by ML Systems for tabular, vision, and time-series models.

## model_config.pbtxt Setup

\`\`\`protobuf
name: "fraud_shield_v2"
platform: "onnxruntime_onnx"
max_batch_size: 64

input [
  {
    name: "transaction_features"
    data_type: TYPE_FP32
    dims: [ 45 ]
  }
]

output [
  {
    name: "fraud_probability"
    data_type: TYPE_FP32
    dims: [ 1 ]
  }
]

dynamic_batching {
  max_queue_delay_microseconds: 500
}

instance_group [
  {
    count: 2
    kind: KIND_GPU
    gpus: [ 0 ]
  }
]
\`\`\`
    `,
  },
  'vllm-serving': {
    slug: 'vllm-serving',
    category: 'Model Management',
    title: 'vLLM Generative AI Serving',
    description: 'High-throughput LLM text generation with PagedAttention and AWQ quantization.',
    order: 5,
    lastUpdated: '2026-08-18',
    sections: [
      { id: 'paged-attention', title: 'PagedAttention Virtual Memory', level: 2 },
      { id: 'speculative-decoding', title: 'Draft Model Speculative Decoding', level: 2 },
    ],
    contentMarkdown: `
# vLLM Generative AI Serving

Serving 7B to 70B parameter Large Language Models (LLMs) requires continuous batching and virtual KV-cache memory management.

## Launching vLLM Engine

\`\`\`bash
python3 -m vllm.entrypoints.openai.api_server \
  --model mlsys/codenexus-7b-awq \
  --quantization awq \
  --tensor-parallel-size 4 \
  --max-model-len 4096 \
  --gpu-memory-utilization 0.90
\`\`\`
    `,
  },
  'drift-detection': {
    slug: 'drift-detection',
    category: 'Observability & Monitoring',
    title: 'PSI & Wasserstein Drift Monitoring',
    description: 'Mathematical formulation and automated triggers for Population Stability Index (PSI) feature drift monitoring.',
    order: 6,
    lastUpdated: '2026-08-24',
    sections: [
      { id: 'psi-formula', title: 'Population Stability Index (PSI) Math', level: 2 },
      { id: 'wasserstein', title: 'Wasserstein Distance (Earth Mover)', level: 2 },
      { id: 'alert-thresholds', title: 'Automated Pipeline Triggers', level: 2 },
    ],
    contentMarkdown: `
# PSI & Wasserstein Drift Monitoring

Feature drift occurs when live production input feature distributions diverge from baseline training datasets.

## Population Stability Index (PSI) Formula

$$PSI = \\sum_{i=1}^{K} (T_i - B_i) \\times \\ln\\left(\\frac{T_i}{B_i}\\right)$$

Where $B_i$ is baseline reference frequency and $T_i$ is target empirical production frequency in bin $i$.

### Operational Thresholds:
* **PSI < 0.10**: Distribution aligned. Model predictions remain accurate.
* **0.10 <= PSI < 0.25**: Moderate drift. System logs warning alert.
* **PSI >= 0.25**: Severe drift. Automated pipeline DAG triggers model retraining.
    `,
  },
  'python-sdk': {
    slug: 'python-sdk',
    category: 'APIs & SDKs',
    title: 'Python SDK Reference (`mlsys`)',
    description: 'Complete Python SDK reference for `mlsys` package.',
    order: 7,
    lastUpdated: '2026-08-25',
    sections: [
      { id: 'sdk-start-run', title: 'mlsys.start_run()', level: 2 },
      { id: 'sdk-feature-store', title: 'mlsys.features', level: 2 },
      { id: 'sdk-monitoring', title: 'mlsys.monitoring', level: 2 },
    ],
    contentMarkdown: `
# Python SDK Reference

The \`mlsys\` package provides a clean Python API to interact with model registries, feature stores, experiment trackers, and inference endpoints.

\`\`\`python
import mlsys
from mlsys.client import MLSystemsClient

client = MLSystemsClient(host="localhost", port=8080)

# Register model
model = client.models.register(
    name="FraudShield Neural XGBoost",
    path="./model.onnx",
    version="2.4.1"
)

# Fetch monitoring metrics
metrics = client.monitoring.get_metrics(model_id="fraud-shield-v2")
print(f"P99 Latency: {metrics.p99_latency_ms}ms, PSI: {metrics.max_psi}")
\`\`\`
    `,
  },
};
