'use client';

import React, { useState } from 'react';
import { runRecsInference, RecommendationInput, RecommendationResult } from '@/lib/inference/recsEngine';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { Sparkles, Play, Layers, Star, Compass } from 'lucide-react';

export const RecommendationSandbox: React.FC = () => {
  const [userId, setUserId] = useState('user_dev_894');
  const [diversityFactor, setDiversityFactor] = useState(0.3);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [result, setResult] = useState<RecommendationResult>(() =>
    runRecsInference({ userId: 'user_dev_894', diversityFactor: 0.3, topK: 5 })
  );

  const handleRun = () => {
    setResult(runRecsInference({ userId, diversityFactor, categoryFilter: categoryFilter || undefined, topK: 5 }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <Card className="lg:col-span-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-slate-100">User Vector Config</h3>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-300">User Context Identifier</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-xs text-cyan-400 font-mono focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <Slider
            label="MMR Diversity Factor (Similarity vs Discovery)"
            value={diversityFactor}
            min={0.0}
            max={1.0}
            step={0.1}
            onChange={(val) => setDiversityFactor(val)}
          />

          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-300">Category Filter</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-200 font-mono focus:border-cyan-500 focus:outline-none"
            >
              <option value="">All Categories (Multi-Task)</option>
              <option value="Inference">Inference</option>
              <option value="MLOps">MLOps</option>
              <option value="Data Architecture">Data Architecture</option>
              <option value="Training">Training</option>
              <option value="Observability">Observability</option>
            </select>
          </div>
        </div>

        <Button onClick={handleRun} className="w-full" leftIcon={<Play className="w-4 h-4 fill-current" />}>
          Generate Vector Recommendations
        </Button>
      </Card>

      <Card glow className="lg:col-span-7 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">Two-Tower Vector Ranking Output</span>
            <h3 className="text-lg font-bold text-slate-100">Top Product Recommendations</h3>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <span>MRR: <strong className="text-emerald-400">{result.meanReciprocalRank}</strong></span>
            <span>Precision@5: <strong className="text-cyan-400">{result.precisionAtK}</strong></span>
          </div>
        </div>

        {/* Recommendations list */}
        <div className="space-y-3">
          {result.recommendations.map((item, idx) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/80 hover:border-cyan-500/40 transition-all flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-100">{item.title}</h4>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">{item.category}</span>
                  <span>Tags: {item.tags.join(', ')}</span>
                </div>
              </div>

              <div className="text-right font-mono">
                <div className="text-sm font-bold text-cyan-400">{item.finalRankScore.toFixed(3)}</div>
                <div className="text-[10px] text-slate-500">Sim: {item.similarityScore}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
