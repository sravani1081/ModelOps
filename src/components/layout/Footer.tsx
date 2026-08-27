import React from 'react';
import Link from 'next/link';
import { Cpu, Terminal, ShieldCheck, Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Cpu className="h-4 w-4" />
              </div>
              <span className="font-sans text-lg font-extrabold text-slate-100">ML Systems</span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Engineering the infrastructure behind intelligent systems. High-throughput Triton inference, zero-copy feature stores, and automated drift observability.
            </p>
            <div className="flex items-center gap-3 pt-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero Secrets / Local Engine</span>
              </span>
              <span className="text-slate-500">v2.4.0 Production</span>
            </div>
          </div>

          {/* Col 2: Platform Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2">
              <li><Link href="/platform" className="hover:text-cyan-400 transition-colors">Overview</Link></li>
              <li><Link href="/models" className="hover:text-cyan-400 transition-colors">Model Registry</Link></li>
              <li><Link href="/playground" className="hover:text-cyan-400 transition-colors">ML Playground</Link></li>
              <li><Link href="/experiments" className="hover:text-cyan-400 transition-colors">Experiments</Link></li>
              <li><Link href="/datasets" className="hover:text-cyan-400 transition-colors">Datasets</Link></li>
            </ul>
          </div>

          {/* Col 3: Infrastructure */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider">Infrastructure</h4>
            <ul className="space-y-2">
              <li><Link href="/pipelines" className="hover:text-cyan-400 transition-colors">Visual Pipeline Builder</Link></li>
              <li><Link href="/monitoring" className="hover:text-cyan-400 transition-colors">Observability & Drift</Link></li>
              <li><Link href="/architecture" className="hover:text-cyan-400 transition-colors">Architecture Topology</Link></li>
              <li><Link href="/dashboard" className="hover:text-cyan-400 transition-colors">MLOps Dashboard</Link></li>
            </ul>
          </div>

          {/* Col 4: Resources */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/docs" className="hover:text-cyan-400 transition-colors">Documentation</Link></li>
              <li><Link href="/blog" className="hover:text-cyan-400 transition-colors">Engineering Blog</Link></li>
              <li><Link href="/case-studies" className="hover:text-cyan-400 transition-colors">Case Studies</Link></li>
              <li><Link href="/settings" className="hover:text-cyan-400 transition-colors">Settings</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <div>
            © 2026 ML Systems Platform. All systems operational. Built with Next.js, React & Tailwind.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300">Terms of Service</span>
            <span className="hover:text-slate-300">Privacy Policy</span>
            <span className="hover:text-slate-300">Security Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
