'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/data/caseStudiesData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, CheckCircle2, Cpu, Database, Server } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const cs = CASE_STUDIES.find((item) => item.slug === slug) || CASE_STUDIES[0];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/case-studies">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Case Studies
        </Button>
      </Link>

      <div className="space-y-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <Badge variant="cyan">{cs.clientIndustry}</Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">{cs.title}</h1>
        <p className="text-base text-slate-400 font-sans leading-relaxed">{cs.subtitle}</p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cs.metrics.map((m, idx) => (
          <Card key={idx} glow className="space-y-1 text-center">
            <span className="text-[11px] font-mono text-slate-400 block">{m.label}</span>
            <div className="text-2xl font-extrabold font-mono text-emerald-400">{m.value}</div>
            <span className="text-[10px] font-mono text-cyan-400">{m.change}</span>
          </Card>
        ))}
      </div>

      {/* Deep Dive Sections */}
      <div className="space-y-6">
        <Card className="space-y-3">
          <h3 className="text-lg font-bold text-slate-100 font-sans">1. The Problem Statement</h3>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{cs.problemStatement}</p>
        </Card>

        <Card className="space-y-3">
          <h3 className="text-lg font-bold text-slate-100 font-sans">2. System Architecture & Solution</h3>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{cs.architectureDescription}</p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-3">
            <h3 className="text-base font-bold text-slate-100 font-sans">Dataset Lineage</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{cs.datasetDetails}</p>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-base font-bold text-slate-100 font-sans">Model Details & Hardware</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{cs.modelDetails}</p>
          </Card>
        </div>

        <Card glow className="space-y-3 bg-slate-900/90 border-emerald-500/30">
          <h3 className="text-lg font-bold text-emerald-400 font-sans">3. Quantifiable Business Results</h3>
          <p className="text-sm text-slate-200 leading-relaxed font-sans">{cs.results}</p>
        </Card>

        {/* Technologies Badges */}
        <div className="space-y-2 pt-2">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Technology Stack Used</h4>
          <div className="flex flex-wrap gap-2">
            {cs.technologies.map((tech, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
