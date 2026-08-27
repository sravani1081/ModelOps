import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Database,
  Sliders,
  Code,
  Cpu,
  CheckCircle,
  Server,
  Activity,
  Box,
  Workflow,
  ShieldCheck,
  Zap,
  ArrowRight,
} from 'lucide-react';

export default function PlatformPage() {
  const primitives = [
    { icon: <Database className="w-5 h-5 text-cyan-400" />, title: '1. Streaming & Batch Data Ingestion', desc: 'Connect to Spark Delta Lake, Kafka topics, or local Parquet buffers with automatic schema inference and validation.' },
    { icon: <Sliders className="w-5 h-5 text-emerald-400" />, title: '2. Zero-Copy Feature Store', desc: 'Maintain point-in-time correct online feature vectors with sub-millisecond Redis memory lookups.' },
    { icon: <Code className="w-5 h-5 text-purple-400" />, title: '3. Model Development & Notebooks', desc: 'Integrated PyTorch, TensorFlow, and XGBoost environment with automated GPU kernel profiling.' },
    { icon: <Cpu className="w-5 h-5 text-amber-400" />, title: '4. Distributed Training Cluster', desc: 'Scale across multi-node GPU/TPU clusters using Ray Train, PyTorch FSDP, and DeepSpeed ZeRO-3.' },
    { icon: <CheckCircle className="w-5 h-5 text-cyan-400" />, title: '5. Automated Evaluation & Benchmarks', desc: 'Run multi-metric evaluation suits (Accuracy, F1, ROC-AUC, P99 Latency, SHAP feature importance).' },
    { icon: <Server className="w-5 h-5 text-emerald-400" />, title: '6. Triton & vLLM Serving', desc: 'Deploy models to high-throughput Triton and vLLM servers supporting dynamic batching and CUDA shared memory.' },
    { icon: <Activity className="w-5 h-5 text-purple-400" />, title: '7. Real-Time Telemetry & SLA Tracking', desc: 'Live GPU VRAM, CUDA core utilization, and request throughput tracking with sub-second alert triggers.' },
    { icon: <ShieldCheck className="w-5 h-5 text-amber-400" />, title: '8. Statistical Feature Drift Monitor', desc: 'Continuous Population Stability Index (PSI) and Wasserstein distance evaluation to detect silent model degradation.' },
    { icon: <Box className="w-5 h-5 text-cyan-400" />, title: '9. Cryptographic Model Registry', desc: 'Enforce semantic versioning, artifact signing, and automated staging gates prior to production promotion.' },
    { icon: <Workflow className="w-5 h-5 text-emerald-400" />, title: '10. MLflow-Compatible Experiment Tracking', desc: 'Log hyperparameters, loss epoch curves, metrics, and git commit hashes with side-by-side run comparison.' },
    { icon: <Zap className="w-5 h-5 text-purple-400" />, title: '11. Visual ML Pipeline Builder', desc: 'Interactive node DAG builder with cycle validation, topological sorting, and step-by-step progress pulsing.' },
    { icon: <ShieldCheck className="w-5 h-5 text-amber-400" />, title: '12. Governance & Audit Logging', desc: 'Immutable audit logs detailing model deployments, dataset mutations, user permissions, and compliance reports.' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <Badge variant="cyan">Platform Specification</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
          The 12 Core Machine Learning Infrastructure Primitives
        </h1>
        <p className="text-slate-400 text-base leading-relaxed">
          From streaming data ingestion to real-time CUDA inference and statistical drift monitoring, ML Systems provides an integrated production platform designed for enterprise scale.
        </p>
      </div>

      {/* Grid of 12 Primitives */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {primitives.map((p, idx) => (
          <Card key={idx} hoverEffect className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">{p.icon}</div>
              <h3 className="text-sm font-bold text-slate-100">{p.title}</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
          </Card>
        ))}
      </div>

      {/* CTA Footer */}
      <Card glow className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-900/90 border-cyan-500/40">
        <div>
          <h3 className="text-xl font-bold text-slate-100">Ready to build interactive ML pipelines?</h3>
          <p className="text-xs text-slate-400 mt-1">Try our visual node DAG builder with real-time execution simulation.</p>
        </div>
        <Link href="/pipelines">
          <Button rightIcon={<ArrowRight className="w-4 h-4" />}>
            Open Pipeline Builder
          </Button>
        </Link>
      </Card>
    </div>
  );
}
