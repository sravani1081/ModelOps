'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { INITIAL_MODELS } from '@/data/modelsData';
import { FrameworkType, TaskType, DeploymentStatus } from '@/types/model';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Search, Filter, LayoutGrid, List, ArrowUpRight, Box, Cpu } from 'lucide-react';

export default function ModelsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFramework, setSelectedFramework] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'f1' | 'latency' | 'throughput'>('f1');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredModels = INITIAL_MODELS.filter((m) => {
    const matchesQuery = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFramework = selectedFramework === 'ALL' || m.framework === selectedFramework;
    const matchesStatus = selectedStatus === 'ALL' || m.status === selectedStatus;
    return matchesQuery && matchesFramework && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'f1') return b.f1Score - a.f1Score;
    if (sortBy === 'latency') return a.latencyMs - b.latencyMs;
    if (sortBy === 'throughput') return b.throughputQps - a.throughputQps;
    return 0;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Badge variant="cyan">Model Management</Badge>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Production Model Registry</h1>
          <p className="text-sm text-slate-400 mt-1">Browse, inspect, and benchmark production machine learning models.</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            leftIcon={<Box className="w-4 h-4" />}
            onClick={() => {
              alert('Model Registration Wizard: Model artifact SHA256 verified. Uploaded to local registry as "custom_model_v1.onnx". Status: STAGING.');
            }}
          >
            Register New Model
          </Button>

          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg border text-slate-400 transition-colors ${viewMode === 'grid' ? 'border-cyan-500 text-cyan-400 bg-cyan-500/10' : 'border-slate-800 bg-slate-900'}`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-lg border text-slate-400 transition-colors ${viewMode === 'table' ? 'border-cyan-500 text-cyan-400 bg-cyan-500/10' : 'border-slate-800 bg-slate-900'}`}
            title="Table View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        <div className="sm:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search models by name or tag (e.g. xgboost, fraud, nlp)..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-800 bg-slate-900/80 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none font-mono"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={selectedFramework}
            onChange={(e) => setSelectedFramework(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-800 bg-slate-900/80 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="ALL">All Frameworks</option>
            <option value="PyTorch">PyTorch</option>
            <option value="XGBoost">XGBoost</option>
            <option value="Transformers">Transformers</option>
            <option value="TensorFlow">TensorFlow</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-800 bg-slate-900/80 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="Production">Production</option>
            <option value="Staging">Staging</option>
            <option value="Archived">Archived</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full py-2 px-3 rounded-xl border border-slate-800 bg-slate-900/80 text-xs font-mono text-cyan-400 focus:border-cyan-500 focus:outline-none"
          >
            <option value="f1">Sort: F1 Score</option>
            <option value="latency">Sort: Latency</option>
            <option value="throughput">Sort: Throughput</option>
          </select>
        </div>
      </div>

      {/* Grid Display Mode */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map((model) => (
            <Card key={model.id} hoverEffect className="space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="slate">{model.framework}</Badge>
                  <StatusIndicator status={model.status} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-100">{model.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{model.tagline}</p>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800">
                <div className="grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">F1 Score</span>
                    <span className="text-xs font-bold text-emerald-400">{(model.f1Score * 100).toFixed(1)}%</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Latency</span>
                    <span className="text-xs font-bold text-cyan-400">{model.latencyMs}ms</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Throughput</span>
                    <span className="text-xs font-bold text-purple-400">{(model.throughputQps / 1000).toFixed(1)}k QPS</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-mono text-slate-500">Ver: {model.currentVersion}</span>
                  <Link href={`/models/${model.id}`}>
                    <Button variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}>
                      Inspect Model
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Table Display Mode */
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-950 border-b border-slate-800 text-slate-400">
              <tr>
                <th className="p-4">Model Name</th>
                <th className="p-4">Framework</th>
                <th className="p-4">Status</th>
                <th className="p-4">F1 Score</th>
                <th className="p-4">Latency (p95)</th>
                <th className="p-4">Throughput</th>
                <th className="p-4">Version</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredModels.map((m) => (
                <tr key={m.id} className="hover:bg-slate-900/60">
                  <td className="p-4 font-sans font-semibold text-slate-200">{m.name}</td>
                  <td className="p-4 text-cyan-400">{m.framework}</td>
                  <td className="p-4"><StatusIndicator status={m.status} /></td>
                  <td className="p-4 text-emerald-400 font-bold">{(m.f1Score * 100).toFixed(1)}%</td>
                  <td className="p-4 text-cyan-400">{m.latencyMs} ms</td>
                  <td className="p-4 text-purple-400">{m.throughputQps.toLocaleString()} QPS</td>
                  <td className="p-4 text-slate-400">{m.currentVersion}</td>
                  <td className="p-4 text-right">
                    <Link href={`/models/${m.id}`}>
                      <Button variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-3 h-3" />}>
                        Inspect
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
