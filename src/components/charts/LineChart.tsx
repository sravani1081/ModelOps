'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface LineChartSeries {
  name: string;
  color: string;
  data: { x: string | number; y: number }[];
}

interface LineChartProps {
  series: LineChartSeries[];
  height?: number;
  showGrid?: boolean;
  yUnit?: string;
  className?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  series,
  height = 240,
  showGrid = true,
  yUnit = '',
  className,
}) => {
  if (series.length === 0 || series[0].data.length === 0) {
    return <div className="h-48 flex items-center justify-center text-slate-500 text-sm">No data available</div>;
  }

  const allPoints = series.flatMap(s => s.data);
  const yValues = allPoints.map(p => p.y);
  const minY = Math.min(...yValues, 0);
  const maxY = Math.max(...yValues, 1);
  const yPadding = (maxY - minY) * 0.1 || 1;
  const effectiveMinY = Math.max(0, minY - yPadding);
  const effectiveMaxY = maxY + yPadding;

  const pointsCount = series[0].data.length;

  return (
    <div className={cn('w-full relative', className)}>
      <svg className="w-full" style={{ height: `${height}px` }} viewBox={`0 0 500 ${height}`}>
        {/* Grid lines */}
        {showGrid && (
          <g className="stroke-slate-800/80" strokeDasharray="3 3">
            {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
              const y = height - 30 - pct * (height - 50);
              return <line key={i} x1="40" y1={y} x2="490" y2={y} strokeWidth="1" />;
            })}
          </g>
        )}

        {/* Y Axis Labels */}
        {[0, 0.5, 1].map((pct, i) => {
          const val = (effectiveMinY + pct * (effectiveMaxY - effectiveMinY)).toFixed(1);
          const y = height - 30 - pct * (height - 50);
          return (
            <text key={i} x="32" y={y + 4} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
              {val}{yUnit}
            </text>
          );
        })}

        {/* Series Paths */}
        {series.map((s, seriesIdx) => {
          const pathD = s.data
            .map((pt, idx) => {
              const x = 50 + (idx / (pointsCount - 1 || 1)) * 430;
              const yPct = (pt.y - effectiveMinY) / (effectiveMaxY - effectiveMinY || 1);
              const y = height - 30 - yPct * (height - 50);
              return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
            })
            .join(' ');

          return (
            <g key={seriesIdx}>
              <path
                d={pathD}
                fill="none"
                stroke={s.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {s.data.map((pt, idx) => {
                const x = 50 + (idx / (pointsCount - 1 || 1)) * 430;
                const yPct = (pt.y - effectiveMinY) / (effectiveMaxY - effectiveMinY || 1);
                const y = height - 30 - yPct * (height - 50);
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r="3.5"
                    fill={s.color}
                    className="transition-all hover:r-5 cursor-pointer"
                  >
                    <title>{`${s.name}: ${pt.y}${yUnit} (${pt.x})`}</title>
                  </circle>
                );
              })}
            </g>
          );
        })}

        {/* X Axis Labels */}
        {series[0].data.map((pt, idx) => {
          const x = 50 + (idx / (pointsCount - 1 || 1)) * 430;
          return (
            <text key={idx} x={x} y={height - 8} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
              {pt.x}
            </text>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center justify-end gap-4 mt-2">
        {series.map((s, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: s.color }} />
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
