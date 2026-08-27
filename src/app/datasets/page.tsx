'use client';

import React, { useState } from 'react';
import { INITIAL_DATASETS } from '@/data/datasetsData';
import { DatasetItem } from '@/types/dataset';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { formatBytes, formatNumber } from '@/lib/utils';
import { Database, Search, Filter, AlertTriangle, CheckCircle, FileText, Download } from 'lucide-react';

export default function DatasetsPage() {
  const [datasets] = useState<DatasetItem[]>(INITIAL_DATASETS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [activeDataset, setActiveDataset] = useState<DatasetItem | null>(null);

  const filteredDatasets = datasets.filter((d) => {
    const matchesQuery = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'ALL' || d.type === selectedType;
    return matchesQuery && matchesType;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Badge variant="cyan">Data Architecture</Badge>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Dataset Catalog & Lineage</h1>
          <p className="text-sm text-slate-400 mt-1">Manage training corpora, inspect feature schemas, and track Population Stability Index (PSI) drift.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search datasets by name or tag (e.g. fraud, telemetry, corpus)..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-800 bg-slate-900/80 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none font-mono"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-800 bg-slate-900/80 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="ALL">All Dataset Types</option>
            <option value="Tabular">Tabular</option>
            <option value="Text / Corpus">Text / Corpus</option>
            <option value="Time Series">Time Series</option>
          </select>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDatasets.map((ds) => (
          <Card key={ds.id} hoverEffect className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="purple">{ds.type}</Badge>
                {ds.driftWarning ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Drift Alert</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                    <CheckCircle className="w-3 h-3" />
                    <span>Stable</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-100">{ds.name}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{ds.description}</p>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Rows</span>
                  <span className="text-xs font-bold text-cyan-400">{formatNumber(ds.rowCount)}</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">File Size</span>
                  <span className="text-xs font-bold text-purple-400">{formatBytes(ds.fileSizeBytes)}</span>
                </div>
                <div className="p-2 rounded bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Quality</span>
                  <span className="text-xs font-bold text-emerald-400">{ds.qualityScore}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-mono text-slate-500">Ver: {ds.version}</span>
                <Button variant="outline" size="sm" onClick={() => setActiveDataset(ds)} leftIcon={<FileText className="w-3.5 h-3.5" />}>
                  Inspect Schema
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Dataset Schema Inspector Drawer */}
      <Drawer
        isOpen={Boolean(activeDataset)}
        onClose={() => setActiveDataset(null)}
        title={`Dataset Schema: ${activeDataset?.name}`}
      >
        {activeDataset && (
          <div className="space-y-6 font-mono text-xs">
            <div className="space-y-1 p-3 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-500 text-[10px]">Description:</span>
              <p className="font-sans text-slate-300">{activeDataset.description}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Feature Field Schema ({activeDataset.features.length})</h4>
              <div className="space-y-2">
                {activeDataset.features.map((feat, idx) => (
                  <div key={idx} className="p-3 rounded-lg border border-slate-800 bg-slate-950 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-100">{feat.name}</span>
                      <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{feat.dataType}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans">{feat.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Action Buttons */}
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-2">
              <Button
                variant="primary"
                leftIcon={<Download className="w-4 h-4" />}
                onClick={() => {
                  const header = activeDataset.features.map(f => f.name).join(',');
                  const sampleRow = activeDataset.features.map((_, i) => (i * 1.5 + 0.42).toFixed(2)).join(',');
                  const csvContent = "data:text/csv;charset=utf-8," + [header, sampleRow, sampleRow].join('\n');
                  const encodedUri = encodeURI(csvContent);
                  const link = document.createElement("a");
                  link.setAttribute("href", encodedUri);
                  link.setAttribute("download", `${activeDataset.id}_sample.csv`);
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                Download Sample CSV
              </Button>

              <Button
                variant="outline"
                leftIcon={<AlertTriangle className="w-4 h-4 text-amber-400" />}
                onClick={() => {
                  alert(`Statistical Drift Scan triggered for dataset "${activeDataset.name}". Calculated PSI: ${activeDataset.driftPsiScore}. Result: Stable.`);
                }}
              >
                Run Statistical PSI Drift Scan
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
