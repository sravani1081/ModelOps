import React from 'react';
import { cn } from '@/lib/utils';

interface GaugeChartProps {
  value: number; // 0 - 100
  label: string;
  subLabel?: string;
  size?: number;
  color?: string;
  className?: string;
}

export const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  label,
  subLabel,
  size = 160,
  color = '#2dd4bf',
  className,
}) => {
  const radius = size / 2 - 16;
  const circumference = Math.PI * radius; // Semi-circle arc length
  const clampedVal = Math.min(100, Math.max(0, value));
  const strokeDashoffset = circumference - (clampedVal / 100) * circumference;

  return (
    <div className={cn('flex flex-col items-center justify-center relative', className)}>
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        {/* Background Track Arc */}
        <path
          d={`M 16,${size / 2} A ${radius},${radius} 0 0,1 ${size - 16},${size / 2}`}
          fill="none"
          stroke="#1e293b"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Progress Arc */}
        <path
          d={`M 16,${size / 2} A ${radius},${radius} 0 0,1 ${size - 16},${size / 2}`}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-700 ease-out"
        />
      </svg>

      <div className="absolute bottom-2 flex flex-col items-center">
        <span className="text-2xl font-bold font-mono text-slate-100">{clampedVal.toFixed(1)}%</span>
        <span className="text-xs font-mono text-slate-400">{label}</span>
        {subLabel && <span className="text-[10px] text-slate-500">{subLabel}</span>}
      </div>
    </div>
  );
};
