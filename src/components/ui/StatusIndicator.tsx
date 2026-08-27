import React from 'react';
import { cn } from '@/lib/utils';

interface StatusIndicatorProps {
  status: 'Production' | 'Staging' | 'Archived' | 'Training' | 'Failed' | 'Completed' | 'Running' | 'Normal' | 'Warning' | 'Critical' | 'Success';
  showPulse?: boolean;
  showText?: boolean;
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  showPulse = true,
  showText = true,
  className,
}) => {
  let colorClass = 'bg-slate-400 text-slate-300';
  let dotColor = 'bg-slate-400';
  let pulseColor = 'bg-slate-400';

  switch (status) {
    case 'Production':
    case 'Completed':
    case 'Normal':
    case 'Success':
      colorClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      dotColor = 'bg-emerald-400';
      pulseColor = 'bg-emerald-400';
      break;
    case 'Staging':
    case 'Running':
    case 'Training':
      colorClass = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
      dotColor = 'bg-cyan-400';
      pulseColor = 'bg-cyan-400';
      break;
    case 'Warning':
      colorClass = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      dotColor = 'bg-amber-400';
      pulseColor = 'bg-amber-400';
      break;
    case 'Failed':
    case 'Critical':
      colorClass = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      dotColor = 'bg-rose-400';
      pulseColor = 'bg-rose-400';
      break;
    case 'Archived':
      colorClass = 'text-slate-400 bg-slate-800 border-slate-700';
      dotColor = 'bg-slate-400';
      pulseColor = 'bg-slate-400';
      break;
  }

  return (
    <div className={cn('inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs font-mono font-medium', colorClass, className)}>
      <span className="relative flex h-2 w-2">
        {showPulse && (status === 'Production' || status === 'Running' || status === 'Training' || status === 'Critical') && (
          <span className={cn('animate-ping absolute inline-flex h-full w-full rounded-full opacity-75', pulseColor)} />
        )}
        <span className={cn('relative inline-flex rounded-full h-2 w-2', dotColor)} />
      </span>
      {showText && <span>{status}</span>}
    </div>
  );
};
