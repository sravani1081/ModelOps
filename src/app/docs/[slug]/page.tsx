'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { DOC_CATEGORIES, DOC_ARTICLES } from '@/data/docsData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { BookOpen, ChevronRight, Hash, Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function DocArticlePage({ params }: PageProps) {
  const { slug } = use(params);
  const article = DOC_ARTICLES[slug] || DOC_ARTICLES['introduction'];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Category Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="space-y-4">
            <Badge variant="cyan">Knowledge Hub</Badge>
            <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-slate-400">Documentation</h2>
          </div>

          <div className="space-y-6 text-xs font-mono">
            {DOC_CATEGORIES.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">{cat.name}</div>
                <div className="space-y-1 pl-2 border-l border-slate-800">
                  {cat.articles.map((item) => {
                    const isActive = item.slug === slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/docs/${item.slug}`}
                        className={cn(
                          'block py-1.5 px-2.5 rounded transition-colors text-xs',
                          isActive
                            ? 'bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                        )}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Center Article Content Area */}
        <main className="lg:col-span-6 space-y-6">
          <div className="border-b border-slate-800 pb-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span>{article.category}</span>
              <span>/</span>
              <span>Updated {article.lastUpdated}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <h1 className="text-3xl font-extrabold text-slate-100">{article.title}</h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(article.contentMarkdown);
                    alert(`Documentation Markdown for "${article.title}" copied to clipboard!`);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 text-xs font-mono flex items-center gap-1.5 transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Copy Markdown</span>
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">{article.description}</p>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4 font-sans">
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
              {article.contentMarkdown}
            </div>
          </div>
        </main>

        {/* Right Sticky Table of Contents (ToC) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-4">
          <div className="sticky top-24 space-y-3 font-mono text-xs p-4 rounded-xl border border-slate-800/80 bg-slate-900/40">
            <h3 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px]">On This Page</h3>
            <div className="space-y-1.5 text-slate-400">
              {article.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block hover:text-cyan-400 transition-colors truncate"
                >
                  # {sec.title}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
