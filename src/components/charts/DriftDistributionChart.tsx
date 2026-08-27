import React from 'react';
import { FeatureDriftMetric } from '@/types/monitoring';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { cn } from '@/lib/utils';

interface DriftDistributionChartProps {
  metric: FeatureDriftMetric;
  className?: string;
}

export const DriftDistributionChart: React.FC<DriftDistributionChartProps> = ({
  metric,
  className,
}) => {
  const { featureName, psiScore, status, baselineDist, currentDist, bins } = metric;
  const maxVal = Math.max(...baselineDist, ...currentDist, 1);

  return (
    <div className={cn('p-5 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md space-y-4', className)}>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold font-mono text-slate-200">{featureName}</h4>
          <p className="text-xs text-slate-400">
            Population Stability Index (PSI): <span className="font-mono text-cyan-400 font-bold">{psiScore.toFixed(3)}</span>
          </p>
        </div>
        <StatusIndicator status={status} />
      </div>

      {/* Histogram Bins */}
      <div className="space-y-2 pt-2">
        {bins.map((binLabel, i) => {
          const baseCount = baselineDist[i] || 0;
          const currCount = currentDist[i] || 0;
          const basePct = (baseCount / maxVal) * 100;
          const currPct = (currCount / maxVal) * 100;

          return (
            <div key={i} className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Bin: {binLabel}</span>
                <span className="text-slate-500">Base: {baseCount} | Curr: {currCount}</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 h-3 bg-slate-950/80 p-0.5 rounded">
                <div className="bg-cyan-500/80 rounded-sm transition-all" style={{ width: `${basePct}%` }} title={`Baseline: ${baseCount}`} />
                <div className="bg-purple-500/80 rounded-sm transition-all" style={{ width: `${currPct}%` }} title={`Current: ${currCount}`} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-end gap-4 text-xs font-mono text-slate-400 pt-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-cyan-500 rounded-sm inline-block" />
          <span>Baseline Training</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-purple-500 rounded-sm inline-block" />
          <span>Current Inferences</span>
        </div>
      </div>
    </div>
  );
};
