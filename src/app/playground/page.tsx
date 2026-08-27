'use client';

import React, { useState } from 'react';
import { FraudDetectionSandbox } from '@/components/playground/FraudDetectionSandbox';
import { SentimentSandbox } from '@/components/playground/SentimentSandbox';
import { PredictiveMaintenanceSandbox } from '@/components/playground/PredictiveMaintenanceSandbox';
import { RecommendationSandbox } from '@/components/playground/RecommendationSandbox';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Terminal, Shield, MessageSquare, Wrench, Compass, Cpu, AlertCircle } from 'lucide-react';

export default function PlaygroundPage() {
  const [activeTab, setActiveTab] = useState('fraud');

  const tabItems = [
    { id: 'fraud', label: 'Fraud Detection (XGBoost)', icon: <Shield className="w-4 h-4" /> },
    { id: 'sentiment', label: 'NLP Sentiment (DistilBERT)', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Predictive Maintenance (1D-CNN)', icon: <Wrench className="w-4 h-4" /> },
    { id: 'recs', label: 'Recommendation Ranker (DCN-v2)', icon: <Compass className="w-4 h-4" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Page Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <Badge variant="cyan">Local Sandbox</Badge>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-xs">
              <Cpu className="w-3.5 h-3.5" />
              <span>Demo / Client-Side Inference Engine</span>
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Interactive ML Playground</h1>
          <p className="text-sm text-slate-400 mt-1">Test real-time deterministic machine learning inference logic running locally in your browser.</p>
        </div>
      </div>

      {/* Local Engine Banner Notice */}
      <div className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-mono flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0" />
        <div>
          <strong>Local Execution Mode:</strong> Inferences run using deterministic browser-side mathematical algorithms and tokenizers. No API keys or remote cloud AI calls are required.
        </div>
      </div>

      {/* Tab Controls */}
      <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />

      {/* Active Model Sandbox View */}
      {activeTab === 'fraud' && <FraudDetectionSandbox />}
      {activeTab === 'sentiment' && <SentimentSandbox />}
      {activeTab === 'maintenance' && <PredictiveMaintenanceSandbox />}
      {activeTab === 'recs' && <RecommendationSandbox />}
    </div>
  );
}
