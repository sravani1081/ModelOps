'use client';

import React from 'react';
import { INITIAL_PIPELINES } from '@/data/pipelinesData';
import { PipelineCanvas } from '@/components/pipeline/PipelineCanvas';
import { Badge } from '@/components/ui/Badge';

export default function PipelinesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <Badge variant="cyan">Visual Orchestrator</Badge>
        <h1 className="text-3xl font-extrabold text-slate-100 mt-2">ML Pipeline Builder & DAG Runner</h1>
        <p className="text-sm text-slate-400 mt-1">Design, validate, and execute visual node graphs for continuous model training and deployment.</p>
      </div>

      {/* Interactive Visual Canvas Component */}
      <PipelineCanvas initialPipeline={INITIAL_PIPELINES[0]} />
    </div>
  );
}
