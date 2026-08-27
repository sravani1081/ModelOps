'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { INITIAL_MODELS } from '@/data/modelsData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { ConfusionMatrix } from '@/components/charts/ConfusionMatrix';
import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ArrowLeft, Box, Cpu, Activity, History, FileText, Layers, Terminal } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ModelDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const model = INITIAL_MODELS.find((m) => m.id === id) || INITIAL_MODELS[0];
  const [activeTab, setActiveTab] = useState('overview');

  const tabItems = [
    { id: 'overview', label: 'Overview & Metadata', icon: <Box className="w-4 h-4" /> },
    { id: 'confusion', label: 'Confusion Matrix & SHAP', icon: <Activity className="w-4 h-4" /> },
    { id: 'versions', label: 'Version Timeline & Diff', icon: <History className="w-4 h-4" />, badge: model.versions.length },
    { id: 'deployment', label: 'Deployment Config (YAML)', icon: <FileText className="w-4 h-4" /> },
  ];

  const shapChartData = model.featureImportance.map((f) => ({
    label: f.featureName,
    value: f.importanceValue,
    color: '#2dd4bf',
  }));

  const latencyPercentilesChart = [
    { label: 'p50', value: model.latencyPercentiles.p50, color: '#10b981' },
    { label: 'p90', value: model.latencyPercentiles.p90, color: '#3b82f6' },
    { label: 'p95', value: model.latencyPercentiles.p95, color: '#f59e0b' },
    { label: 'p99', value: model.latencyPercentiles.p99, color: '#f43f5e' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Top Back Link & Model Title Header */}
      <div className="space-y-4">
        <Link href="/models">
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Model Registry
          </Button>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="cyan">{model.framework}</Badge>
              <StatusIndicator status={model.status} />
              <span className="text-xs font-mono text-slate-500">ID: {model.id}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100 mt-2">{model.name}</h1>
            <p className="text-sm text-slate-400 mt-1">{model.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              leftIcon={<FileText className="w-4 h-4 text-purple-400" />}
              onClick={() => {
                const specJson = JSON.stringify(model, null, 2);
                const blob = new Blob([specJson], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${model.id}_spec.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
            >
              Export Specs (JSON)
            </Button>
            <Button
              variant="primary"
              leftIcon={<Cpu className="w-4 h-4" />}
              onClick={() => {
                alert(`Deployment sequence initiated for model "${model.name}" (${model.currentVersion}) on Triton cluster "us-east-1-gpu". Status: ACTIVE.`);
              }}
            >
              Deploy to Triton Cluster
            </Button>
            <Link href="/playground">
              <Button leftIcon={<Terminal className="w-4 h-4" />}>
                Test in Playground
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card glow className="space-y-1">
              <span className="text-xs font-mono text-slate-400">Accuracy Score</span>
              <div className="text-2xl font-bold font-mono text-emerald-400">{(model.accuracy * 100).toFixed(2)}%</div>
            </Card>
            <Card glow className="space-y-1">
              <span className="text-xs font-mono text-slate-400">F1 Score</span>
              <div className="text-2xl font-bold font-mono text-cyan-400">{(model.f1Score * 100).toFixed(2)}%</div>
            </Card>
            <Card glow className="space-y-1">
              <span className="text-xs font-mono text-slate-400">P95 Latency</span>
              <div className="text-2xl font-bold font-mono text-amber-400">{model.latencyMs} ms</div>
            </Card>
            <Card glow className="space-y-1">
              <span className="text-xs font-mono text-slate-400">Throughput</span>
              <div className="text-2xl font-bold font-mono text-purple-400">{model.throughputQps.toLocaleString()} QPS</div>
            </Card>
          </div>

          {/* Model Description & System Metadata */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-8 space-y-4">
              <h3 className="font-semibold text-slate-100">Model Architecture Description</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{model.description}</p>

              <div className="pt-4 border-t border-slate-800 space-y-2">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Associated Domain Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {model.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="lg:col-span-4 space-y-4 font-mono text-xs">
              <h3 className="font-semibold text-slate-100 font-sans">System Specs</h3>
              <div className="space-y-2">
                <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                  <span className="text-slate-500">Parameters:</span>
                  <span className="text-slate-200 font-bold">{model.parametersCount}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                  <span className="text-slate-500">Model Size:</span>
                  <span className="text-slate-200">{model.sizeMb} MB</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                  <span className="text-slate-500">Hardware:</span>
                  <span className="text-cyan-400">{model.trainingHardware}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                  <span className="text-slate-500">Target Env:</span>
                  <span className="text-slate-200">{model.targetEnvironment}</span>
                </div>
                <div className="flex justify-between pb-1.5">
                  <span className="text-slate-500">Owner Team:</span>
                  <span className="text-slate-300">{model.owner}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Tab 2: Confusion Matrix & SHAP */}
      {activeTab === 'confusion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <ConfusionMatrix data={model.confusionMatrix} />
          </div>
          <Card className="lg:col-span-6 space-y-4">
            <h3 className="font-semibold text-slate-100">SHAP Feature Importances</h3>
            <BarChart data={shapChartData} horizontal />
          </Card>
        </div>
      )}

      {/* Tab 3: Version Timeline & Diff */}
      {activeTab === 'versions' && (
        <div className="space-y-4">
          {model.versions.map((ver) => (
            <Card key={ver.version} className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-cyan-400">{ver.version}</span>
                  <StatusIndicator status={ver.status} />
                  <span className="text-slate-500">Commit: {ver.commitHash}</span>
                </div>
                <span className="text-slate-400">{ver.releaseDate}</span>
              </div>
              <p className="text-slate-300 font-sans">{ver.changelog}</p>
              <div className="grid grid-cols-4 gap-2 text-slate-400 pt-1">
                <span>Accuracy: <strong className="text-emerald-400">{(ver.accuracy * 100).toFixed(1)}%</strong></span>
                <span>F1: <strong className="text-cyan-400">{(ver.f1Score * 100).toFixed(1)}%</strong></span>
                <span>Latency: <strong>{ver.latencyMs}ms</strong></span>
                <span>Size: <strong>{ver.sizeMb}MB</strong></span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Tab 4: Deployment Config YAML */}
      {activeTab === 'deployment' && (
        <div className="space-y-4">
          <Card className="space-y-2">
            <h3 className="font-semibold text-slate-100">Kubeflow / Triton Kubernetes Deployment Spec</h3>
            <p className="text-xs text-slate-400">Production manifest definition used to deploy this model version to Triton Inference Server.</p>
          </Card>
          <CodeBlock code={model.deploymentYaml} language="yaml" title="deployment.yaml" />
        </div>
      )}
    </div>
  );
}
