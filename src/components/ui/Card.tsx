import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  glow = false,
  hoverEffect = false,
}) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md p-6 text-slate-100 transition-all duration-200',
        glow && 'border-cyan-500/30 shadow-lg shadow-cyan-500/5',
        hoverEffect && 'hover:border-cyan-500/50 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </div>
  );
};
