'use client';

import React, { useState, useEffect } from 'react';
import { Search, Box, Database, Workflow, BookOpen, Layers, Terminal, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { INITIAL_MODELS } from '@/data/modelsData';
import { INITIAL_DATASETS } from '@/data/datasetsData';
import { DOC_CATEGORIES } from '@/data/docsData';
import { CASE_STUDIES } from '@/data/caseStudiesData';
import { BLOG_POSTS } from '@/data/blogData';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    router.push(path);
    onClose();
  };

  const q = query.toLowerCase().trim();

  // Search results
  const matchedModels = INITIAL_MODELS.filter(m => m.name.toLowerCase().includes(q) || m.tags.some(t => t.toLowerCase().includes(q)));
  const matchedDatasets = INITIAL_DATASETS.filter(d => d.name.toLowerCase().includes(q) || d.tags.some(t => t.toLowerCase().includes(q)));
  const matchedCaseStudies = CASE_STUDIES.filter(c => c.title.toLowerCase().includes(q) || c.clientIndustry.toLowerCase().includes(q));
  const matchedBlogs = BLOG_POSTS.filter(b => b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search models, datasets, docs, pipelines, or case studies (Ctrl+K)..."
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-sm font-mono"
            autoFocus
          />
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-4 custom-scrollbar">
          {/* Main Navigation Quick Links */}
          {!q && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider">Quick Navigation</div>
              <div className="grid grid-cols-2 gap-1 text-xs">
                <button onClick={() => navigateTo('/playground')} className="flex items-center gap-2 p-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-400">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>ML Playground</span>
                </button>
                <button onClick={() => navigateTo('/pipelines')} className="flex items-center gap-2 p-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-400">
                  <Workflow className="w-4 h-4 text-purple-400" />
                  <span>Visual Pipeline Builder</span>
                </button>
                <button onClick={() => navigateTo('/monitoring')} className="flex items-center gap-2 p-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-400">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <span>Drift & Observability</span>
                </button>
                <button onClick={() => navigateTo('/architecture')} className="flex items-center gap-2 p-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-400">
                  <Box className="w-4 h-4 text-amber-400" />
                  <span>Architecture Topology</span>
                </button>
              </div>
            </div>
          )}

          {/* Models */}
          {matchedModels.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5 text-cyan-400" />
                <span>Models ({matchedModels.length})</span>
              </div>
              <div className="space-y-1">
                {matchedModels.map(m => (
                  <button
                    key={m.id}
                    onClick={() => navigateTo(`/models/${m.id}`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800 text-left transition-colors"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{m.name}</div>
                      <div className="text-[11px] text-slate-400">{m.tagline}</div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{m.framework}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Datasets */}
          {matchedDatasets.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-purple-400" />
                <span>Datasets ({matchedDatasets.length})</span>
              </div>
              <div className="space-y-1">
                {matchedDatasets.map(d => (
                  <button
                    key={d.id}
                    onClick={() => navigateTo('/datasets')}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800 text-left transition-colors"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{d.name}</div>
                      <div className="text-[11px] text-slate-400">{d.type} • {d.rowCount.toLocaleString()} rows</div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">{d.version}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Case Studies */}
          {matchedCaseStudies.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>Case Studies ({matchedCaseStudies.length})</span>
              </div>
              <div className="space-y-1">
                {matchedCaseStudies.map(c => (
                  <button
                    key={c.slug}
                    onClick={() => navigateTo(`/case-studies/${c.slug}`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800 text-left transition-colors"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{c.title}</div>
                      <div className="text-[11px] text-slate-400">{c.clientIndustry}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 text-[11px] font-mono text-slate-500 flex items-center justify-between">
          <span>Navigate with ↑ ↓ Esc to close</span>
          <span className="text-cyan-400">ML Systems Search</span>
        </div>
      </div>
    </div>
  );
};
