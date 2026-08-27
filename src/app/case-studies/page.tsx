import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/data/caseStudiesData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <Badge variant="purple">Enterprise Success</Badge>
        <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Production Case Studies</h1>
        <p className="text-sm text-slate-400 mt-1">Discover how enterprise teams leverage ML Systems for zero-downtime predictive maintenance, sub-5ms fraud detection, and recommendation ranking.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CASE_STUDIES.map((cs) => (
          <Card key={cs.slug} hoverEffect className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">{cs.clientIndustry}</span>
              <h2 className="text-lg font-bold text-slate-100">{cs.title}</h2>
              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans">{cs.summary}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {cs.metrics.slice(0, 2).map((m, idx) => (
                  <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block truncate">{m.label}</span>
                    <span className="text-emerald-400 font-bold">{m.value}</span>
                  </div>
                ))}
              </div>

              <Link href={`/case-studies/${cs.slug}`}>
                <Button variant="ghost" size="sm" className="w-full justify-between" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Read Full Architecture & Results
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
