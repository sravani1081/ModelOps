'use client';

import React from 'react';
import { ArchitectureCanvas } from '@/components/architecture/ArchitectureCanvas';
import { Badge } from '@/components/ui/Badge';

export default function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <Badge variant="cyan">System Topology</Badge>
        <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Platform System Architecture</h1>
        <p className="text-sm text-slate-400 mt-1">Interactive 2D system topology map showing sub-millisecond data flow between API gateway, feature stores, Triton inference servers, and monitoring agents.</p>
      </div>

      <ArchitectureCanvas />
    </div>
  );
}
