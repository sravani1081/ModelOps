'use client';

import React, { useState } from 'react';
import { INITIAL_SYSTEM_METRICS } from '@/data/monitoringData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { LineChart } from '@/components/charts/LineChart';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { DriftDistributionChart } from '@/components/charts/DriftDistributionChart';
import { Activity, AlertTriangle, ShieldAlert, Cpu, Layers, RefreshCcw } from 'lucide-react';

export default function MonitoringPage() {
  const [metrics] = useState(INITIAL_SYSTEM_METRICS);

  const throughputSeries = [
    {
      name: 'Throughput (QPS)',
      color: '#3b82f6',
      data: metrics.throughputHistory.map(p => ({ x: p.timestamp, y: p.value })),
    },
  ];

  const latencySeries = [
    {
      name: 'P99 Latency (ms)',
      color: '#f59e0b',
      data: metrics.latencyHistory.map(p => ({ x: p.timestamp, y: p.value })),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Badge variant="emerald">Real-Time Observability</Badge>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">ML Systems Monitoring & Drift Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Track latency SLAs, GPU compute load, and statistical feature drift across production endpoints.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-900 border border-slate-800 p-2.5 rounded-xl">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Live Stream Active (5s refresh)</span>
          </div>

          <button
            onClick={() => {
              alert('Telemetry data re-synced from Triton cluster metrics server. QPS: 18,420, P99: 4.18ms.');
            }}
            className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all font-mono text-xs flex items-center gap-2"
          >
            <RefreshCcw className="w-4 h-4 text-cyan-400" />
            <span>Refresh Now</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Total Inferences (24h)</span>
          <div className="text-2xl font-bold font-mono text-cyan-400">{(metrics.totalInferences24h / 1e9).toFixed(2)}B</div>
        </Card>
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Avg / P99 Latency</span>
          <div className="text-2xl font-bold font-mono text-amber-400">{metrics.avgLatencyMs} / {metrics.p99LatencyMs} ms</div>
        </Card>
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Error Rate</span>
          <div className="text-2xl font-bold font-mono text-emerald-400">{(metrics.errorRatePct * 100).toFixed(3)}%</div>
        </Card>
        <Card glow className="space-y-1">
          <span className="text-xs font-mono text-slate-400">Active Models</span>
          <div className="text-2xl font-bold font-mono text-purple-400">{metrics.activeModelsCount}</div>
        </Card>
      </div>

      {/* Traffic & Latency Line Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6 space-y-4">
          <h3 className="text-sm font-semibold font-mono text-slate-200">Production Traffic Volume (Requests / sec)</h3>
          <LineChart series={throughputSeries} height={220} yUnit=" QPS" />
        </Card>

        <Card className="lg:col-span-6 space-y-4">
          <h3 className="text-sm font-semibold font-mono text-slate-200">P99 Latency Distribution (ms)</h3>
          <LineChart series={latencySeries} height={220} yUnit="ms" />
        </Card>
      </div>

      {/* Hardware Utilization Gauges */}
      <Card className="space-y-4">
        <h3 className="text-sm font-semibold font-mono text-slate-200">Cluster Resource Utilization</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
          <GaugeChart value={metrics.gpuUtilizationPct} label="GPU Core Load" color="#2dd4bf" />
          <GaugeChart value={(metrics.vramUsedGb / metrics.vramTotalGb) * 100} label="VRAM Memory" subLabel={`${metrics.vramUsedGb}GB / ${metrics.vramTotalGb}GB`} color="#a855f7" />
          <GaugeChart value={metrics.cpuUtilizationPct} label="Host CPU Load" color="#3b82f6" />
        </div>
      </Card>

      {/* Statistical Feature Drift Analyzers */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-100">Population Stability Index (PSI) Feature Drift Analyzers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.featureDrifts.map((fd, idx) => (
            <DriftDistributionChart key={idx} metric={fd} />
          ))}
        </div>
      </div>

      {/* Live Alerts Feed */}
      <Card className="space-y-4">
        <h3 className="text-sm font-semibold font-mono text-slate-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <span>Active System Alerts Feed ({metrics.recentAlerts.length})</span>
        </h3>
        <div className="space-y-2">
          {metrics.recentAlerts.map((alt) => (
            <div key={alt.id} className="p-3 rounded-lg border border-slate-800 bg-slate-950 font-mono text-xs flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <StatusIndicator status={alt.severity === 'Critical' ? 'Critical' : alt.severity === 'Warning' ? 'Warning' : 'Normal'} />
                  <span className="font-bold text-slate-200">{alt.title}</span>
                </div>
                <p className="text-slate-400 font-sans">{alt.description}</p>
              </div>
              <span className="text-slate-500 shrink-0">{alt.timestamp}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
