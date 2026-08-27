import React from 'react';
import { cn } from '@/lib/utils';

export interface BarChartItem {
  label: string;
  value: number;
  color?: string;
  subValue?: string;
}

interface BarChartProps {
  data: BarChartItem[];
  horizontal?: boolean;
  maxVal?: number;
  className?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  horizontal = true,
  maxVal,
  className,
}) => {
  const computedMax = maxVal || Math.max(...data.map(d => Math.abs(d.value)), 1);

  if (horizontal) {
    return (
      <div className={cn('space-y-3.5', className)}>
        {data.map((item, idx) => {
          const widthPct = Math.min(100, Math.max(2, (Math.abs(item.value) / computedMax) * 100));
          const barColor = item.color || '#2dd4bf';

          return (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-300 font-medium truncate max-w-[240px]" title={item.label}>
                  {item.label}
                </span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-cyan-400 font-semibold">{item.value.toFixed(3)}</span>
                  {item.subValue && <span className="text-slate-500 text-[11px]">{item.subValue}</span>}
                </div>
              </div>
              <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${widthPct}%`, backgroundColor: barColor }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('flex items-end gap-3 h-48 pt-6 pb-6 px-2 border-b border-slate-800', className)}>
      {data.map((item, idx) => {
        const heightPct = Math.min(100, Math.max(4, (Math.abs(item.value) / computedMax) * 100));
        const barColor = item.color || '#2dd4bf';

        return (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
            <span className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
              {item.value}
            </span>
            <div className="w-full bg-slate-800/80 rounded-t-md overflow-hidden flex flex-col justify-end" style={{ height: '100%' }}>
              <div
                className="w-full rounded-t-md transition-all duration-500"
                style={{ height: `${heightPct}%`, backgroundColor: barColor }}
              />
            </div>
            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[50px]" title={item.label}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
