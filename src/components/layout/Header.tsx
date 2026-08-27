'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Cpu,
  Search,
  Sliders,
  Sun,
  Moon,
  Menu,
  X,
  Activity,
  ChevronRight,
  Terminal,
  Workflow,
  Box,
  Layers,
} from 'lucide-react';
import { CommandPalette } from './CommandPalette';
import { Button } from '@/components/ui/Button';
import { getStoredSettings, saveStoredSettings } from '@/lib/storage/localStorageManager';
import { cn } from '@/lib/utils';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const settings = getStoredSettings();
    setTheme(settings.theme === 'light' ? 'light' : 'dark');
    if (settings.theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    const settings = getStoredSettings();
    settings.theme = newTheme;
    saveStoredSettings(settings);
    if (newTheme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  };

  const navLinks = [
    { href: '/platform', label: 'Platform' },
    { href: '/models', label: 'Models' },
    { href: '/playground', label: 'Playground' },
    { href: '/experiments', label: 'Experiments' },
    { href: '/datasets', label: 'Datasets' },
    { href: '/pipelines', label: 'Pipelines' },
    { href: '/monitoring', label: 'Monitoring' },
    { href: '/docs', label: 'Docs' },
    { href: '/blog', label: 'Blog' },
    { href: '/case-studies', label: 'Case Studies' },
    { href: '/architecture', label: 'Architecture' },
    { href: '/dashboard', label: 'Dashboard' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20 transition-all group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
                  <Cpu className="h-5 w-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <span className="font-sans text-base font-extrabold tracking-tight text-slate-100 group-hover:text-cyan-400 transition-colors">
                  ML Systems
                </span>
                <span className="block text-[9px] font-mono tracking-widest text-slate-500 uppercase">
                  Infra Engine
                </span>
              </div>
            </Link>

            {/* System Status Badge */}
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Cluster Operational</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 text-xs font-medium text-slate-300">
            {navLinks.slice(0, 8).map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-2.5 py-1.5 rounded-lg transition-colors',
                    isActive
                      ? 'text-cyan-400 bg-cyan-500/10 font-semibold'
                      : 'hover:text-slate-100 hover:bg-slate-800/60'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Search */}
          <div className="flex items-center gap-2.5">
            {/* Search Trigger */}
            <button
              onClick={() => setIsCommandOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-xs font-mono transition-all"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700">
                Ctrl+K
              </kbd>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
            </button>

            {/* Settings Link */}
            <Link href="/settings" className="hidden sm:inline-block">
              <button
                className="p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors"
                title="System Settings"
              >
                <Sliders className="w-4 h-4" />
              </button>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-100"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="xl:hidden border-b border-slate-800 bg-slate-950 p-4 space-y-2 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'p-2.5 rounded-lg border border-slate-800/80 bg-slate-900/60 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 flex items-center justify-between',
                    pathname === link.href && 'border-cyan-500/40 text-cyan-400 font-semibold'
                  )}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Command Palette Modal */}
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </>
  );
};
