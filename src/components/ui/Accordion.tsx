'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, className }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => {
        const isOpen = item.id === openId;
        return (
          <div
            key={item.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden transition-all"
          >
            <button
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between p-4 text-left font-medium text-slate-200 hover:text-cyan-400 transition-colors"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn('w-4 h-4 text-slate-400 transition-transform duration-200', isOpen && 'rotate-180 text-cyan-400')}
              />
            </button>
            {isOpen && (
              <div className="px-4 pb-4 pt-1 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
