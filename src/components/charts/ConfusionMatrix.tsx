import React from 'react';
import { ConfusionMatrixData } from '@/types/model';
import { cn } from '@/lib/utils';

interface ConfusionMatrixProps {
  data: ConfusionMatrixData;
  className?: string;
}

export const ConfusionMatrix: React.FC<ConfusionMatrixProps> = ({ data, className }) => {
  const { labels, matrix } = data;
  const flatValues = matrix.flat();
  const maxVal = Math.max(...flatValues, 1);

  return (
    <div className={cn('p-4 rounded-xl border border-slate-800 bg-slate-950/60', className)}>
      <h4 className="text-xs font-mono text-slate-400 mb-4 uppercase tracking-wider">Confusion Matrix Heatmap</h4>

      <div className="overflow-x-auto">
        <div className="min-w-[320px]">
          {/* Header row labels */}
          <div className="grid grid-cols-[120px_repeat(auto-fit,minmax(60px,1fr))] gap-1 mb-2 text-xs font-mono text-slate-400">
            <div className="text-right pr-2 text-slate-500 italic">Actual \ Pred</div>
            {labels.map((lbl, idx) => (
              <div key={idx} className="text-center truncate font-medium text-cyan-300" title={lbl}>
                {lbl}
              </div>
            ))}
          </div>

          {/* Matrix rows */}
          {matrix.map((row, rIdx) => (
            <div
              key={rIdx}
              className="grid grid-cols-[120px_repeat(auto-fit,minmax(60px,1fr))] gap-1 mb-1 items-center"
            >
              <div className="text-xs font-mono font-medium text-slate-300 truncate pr-2 text-right" title={labels[rIdx]}>
                {labels[rIdx]}
              </div>

              {row.map((val, cIdx) => {
                const ratio = val / maxVal;
                const isDiagonal = rIdx === cIdx;
                const bgAlpha = Math.max(0.1, ratio);

                return (
                  <div
                    key={cIdx}
                    className={cn(
                      'h-12 rounded-lg flex flex-col items-center justify-center p-1 font-mono transition-all border',
                      isDiagonal
                        ? 'border-emerald-500/40 text-emerald-300 font-bold'
                        : 'border-slate-800 text-slate-300'
                    )}
                    style={{
                      backgroundColor: isDiagonal
                        ? `rgba(16, 185, 129, ${bgAlpha * 0.4})`
                        : `rgba(244, 63, 94, ${bgAlpha * 0.3})`,
                    }}
                    title={`Actual: ${labels[rIdx]}, Predicted: ${labels[cIdx]} => Count: ${val}`}
                  >
                    <span className="text-sm">{val}</span>
                    <span className="text-[10px] opacity-70">({(ratio * 100).toFixed(0)}%)</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
