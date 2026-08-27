'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { INITIAL_MODELS } from '@/data/modelsData';
import { INITIAL_SYSTEM_METRICS } from '@/data/monitoringData';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { Activity, Terminal, Workflow, Layers, ArrowUpRight, Cpu, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Badge variant="cyan">Command Center</Badge>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">ML Operations Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Single-pane-of-glass overview of cluster health, model deployments, and active alert signals.</p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/playground">
            <Button size="sm" leftIcon={<Terminal className="w-3.5 h-3.5" />}>
              Open Playground
            </Button>
          </Link>
          <Link href="/pipelines">
            <Button variant="outline" size="sm" leftIcon={<Workflow className="w-3.5 h-3.5" />}>
              Pipeline Builder
            </Button>
          </Link>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Total Inferences (24h)</span>
          <div className="text-2xl font-bold font-mono text-cyan-400">1.42 Billion</div>
          <span className="text-[10px] text-slate-500">p99 Latency: 4.2ms</span>
        </Card>
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Active Models</span>
          <div className="text-2xl font-bold font-mono text-emerald-400">24 Deployed</div>
          <span className="text-[10px] text-slate-500">4 Staging / 2 Training</span>
        </Card>
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Feature Store QPS</span>
          <div className="text-2xl font-bold font-mono text-purple-400">10.5 Million</div>
          <span className="text-[10px] text-slate-500">0.4ms Redis Lookup</span>
        </Card>
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Health Score</span>
          <div className="text-2xl font-bold font-mono text-emerald-400">98.4%</div>
          <span className="text-[10px] text-slate-500">Cluster Nominal</span>
        </Card>
      </div>

      {/* Main Grid: Active Models & Cluster Utilization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Models Table */}
        <Card className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-semibold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Active Deployed Models</span>
            </h3>
            <Link href="/models" className="text-xs font-mono text-cyan-400 hover:underline">View All Models →</Link>
          </div>

          <div className="space-y-2">
            {INITIAL_MODELS.slice(0, 4).map((m) => (
              <div key={m.id} className="p-3 rounded-lg border border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs font-mono">
                <div>
                  <div className="font-bold text-slate-200 font-sans">{m.name}</div>
                  <div className="text-slate-500 text-[10px]">{m.framework} • Ver {m.currentVersion}</div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-emerald-400 font-bold">F1: {(m.f1Score * 100).toFixed(1)}%</span>
                  <span className="text-cyan-400">{m.latencyMs}ms</span>
                  <StatusIndicator status={m.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Cluster Gauges & Active Alerts */}
        <Card glow className="lg:col-span-4 space-y-5">
          <h3 className="font-semibold text-slate-100 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Cluster Load Gauges</span>
          </h3>

          <div className="flex justify-center">
            <GaugeChart value={78.4} label="GPU Core Utilization" color="#2dd4bf" />
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Recent System Alerts</span>
            {INITIAL_SYSTEM_METRICS.recentAlerts.slice(0, 2).map((alt) => (
              <div key={alt.id} className="p-2.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-400">{alt.title}</span>
                  <span className="text-[10px] text-slate-500">{alt.timestamp}</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">{alt.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
