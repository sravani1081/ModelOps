import React from 'react';
import Link from 'next/link';
import {
  Cpu,
  Zap,
  Activity,
  Shield,
  Workflow,
  Database,
  Box,
  Layers,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { CASE_STUDIES } from '@/data/caseStudiesData';

export default function HomePage() {
  const faqItems = [
    {
      id: 'faq-1',
      title: 'Does ML Systems require external API keys or cloud AI services?',
      content: 'No. ML Systems is engineered to run entirely out-of-the-box in local/demo mode without requiring OpenAI keys, Hugging Face tokens, AWS credentials, or external API endpoints. All model inferences, feature store lookups, statistical drift calculations, and pipeline DAG simulations run client-side with zero external secrets.',
    },
    {
      id: 'faq-2',
      title: 'How does ML Systems handle sub-10ms inference latency SLAs?',
      content: 'ML Systems integrates with Triton Inference Server and vLLM execution providers, leveraging CUDA shared memory IPC, TensorRT FP16 quantization, and Apache Arrow zero-copy memory buffers to eliminate data serialization overhead.',
    },
    {
      id: 'faq-3',
      title: 'What statistical methods are used for production drift monitoring?',
      content: 'The platform continuously monitors live inference request streams using Population Stability Index (PSI) and Wasserstein Distance (Earth Mover Distance) metrics, triggering automated retraining pipelines whenever feature distributions shift beyond preset statistical thresholds.',
    },
    {
      id: 'faq-4',
      title: 'Can I design and simulate visual MLOps pipelines locally?',
      content: 'Yes! The built-in Visual ML Pipeline Builder provides a full drag-and-drop node DAG builder with real-time graph cycle detection, topological sorting, step-by-step progress pulsing, and streaming execution logs.',
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 border-b border-slate-800/80 bg-slate-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-gradient-radial from-cyan-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Production ML Systems Platform v2.4</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300 font-semibold">Zero Credentials Required</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.1]">
              Engineering the infrastructure behind <span className="bg-gradient-to-r from-cyan-400 via-emerald-300 to-purple-400 bg-clip-text text-transparent">intelligent systems.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl font-sans">
              Deploy, scale, and observe high-throughput machine learning infrastructure. Powered by zero-copy feature stores, Triton GPU serving, and automated statistical drift detection.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/playground">
              <Button size="lg" leftIcon={<Terminal className="w-5 h-5" />}>
                Launch ML Playground
              </Button>
            </Link>
            <Link href="/pipelines">
              <Button variant="outline" size="lg" leftIcon={<Workflow className="w-5 h-5" />}>
                Explore Pipeline Builder
              </Button>
            </Link>
          </div>

          {/* Quick Terminal Code Snippet */}
          <div className="pt-4 max-w-2xl">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 font-mono text-xs text-slate-300 flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">$</span>
                <span>pip install mlsys-sdk && mlsys run --local-mode</span>
              </div>
              <Badge variant="emerald">Ready to Run</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Global Metric Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card glow className="space-y-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Daily Inferences</span>
            <div className="text-3xl font-extrabold font-mono text-cyan-400">1.42 Billion</div>
            <span className="text-[11px] text-slate-500">Across 24 active production models</span>
          </Card>

          <Card glow className="space-y-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">P99 Latency SLA</span>
            <div className="text-3xl font-extrabold font-mono text-emerald-400">4.2 ms</div>
            <span className="text-[11px] text-slate-500">Triton CUDA Shared Memory</span>
          </Card>

          <Card glow className="space-y-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Feature Store QPS</span>
            <div className="text-3xl font-extrabold font-mono text-purple-400">10.5 Million</div>
            <span className="text-[11px] text-slate-500">Feast + Redis Zero-Copy</span>
          </Card>

          <Card glow className="space-y-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">System Availability</span>
            <div className="text-3xl font-extrabold font-mono text-amber-400">99.99%</div>
            <span className="text-[11px] text-slate-500">Multi-region active-active cluster</span>
          </Card>
        </div>
      </section>

      {/* 3. Core Platform Primitives Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="cyan">Platform Architecture</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-100">
            Engineered for high-concurrency production workloads.
          </h2>
          <p className="text-sm text-slate-400">
            A unified suite of primitives bringing discipline, speed, and statistical rigor to machine learning operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card hoverEffect className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Zero-Copy Feature Store</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Eliminate REST serialization overhead. Retrieve point-in-time correct online feature vectors with sub-millisecond Redis memory IPC.
            </p>
            <Link href="/platform" className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:underline pt-2">
              Learn more <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>

          <Card hoverEffect className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/30">
              <Box className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Cryptographic Model Registry</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Complete lineage tracking linking training commits, hyperparameter sets, dataset hashes, and production deployment endpoints.
            </p>
            <Link href="/models" className="inline-flex items-center gap-1 text-xs font-mono text-purple-400 hover:underline pt-2">
              Explore registry <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>

          <Card hoverEffect className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Statistical Drift Observability</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-time Population Stability Index (PSI) and Wasserstein Distance monitoring to detect distribution shifts before models degrade.
            </p>
            <Link href="/monitoring" className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:underline pt-2">
              View monitoring <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>
        </div>
      </section>

      {/* 4. Interactive Enterprise Case Studies */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="purple">Case Studies</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100 mt-2">
              Proven results across critical industries.
            </h2>
          </div>
          <Link href="/case-studies">
            <Button variant="outline" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
              All Case Studies
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((cs) => (
            <Card key={cs.slug} hoverEffect className="space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                  {cs.clientIndustry}
                </span>
                <h3 className="text-base font-bold text-slate-100">{cs.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{cs.summary}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  {cs.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800">
                      <span className="text-slate-500 text-[10px] block truncate">{m.label}</span>
                      <span className="text-emerald-400 font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>
                <Link href={`/case-studies/${cs.slug}`} className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:underline pt-1">
                  Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <Badge variant="amber">FAQ</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion items={faqItems} />
      </section>

      {/* 6. CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card glow className="p-10 text-center space-y-6 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-cyan-500/40">
          <h2 className="text-3xl font-extrabold text-slate-100">
            Ready to test local ML Systems infrastructure?
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Run deterministic model inferences, build pipeline DAGs, and inspect drift metrics with zero API keys and zero credentials.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/playground">
              <Button size="lg" leftIcon={<Terminal className="w-5 h-5" />}>
                Launch Playground Sandbox
              </Button>
            </Link>
            <Link href="/docs">
              <Button variant="outline" size="lg">
                View Documentation
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
