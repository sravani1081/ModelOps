'use client';

import React, { useState, useEffect } from 'react';
import { getStoredSettings, saveStoredSettings, clearAllLocalState, DEFAULT_SETTINGS } from '@/lib/storage/localStorageManager';
import { AppSettings, ThemeMode, AccentColor } from '@/types/settings';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Sliders, Sun, Moon, RefreshCcw, Download, Trash2, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setSettings(getStoredSettings());
  }, []);

  const handleSave = (updated: AppSettings) => {
    setSettings(updated);
    saveStoredSettings(updated);
    if (updated.theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleExportState = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settings, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "ml_systems_settings_config.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleResetState = () => {
    clearAllLocalState();
    setSettings(DEFAULT_SETTINGS);
    document.documentElement.classList.remove('light');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Badge variant="cyan">User & System Configuration</Badge>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Platform Settings</h1>
          <p className="text-sm text-slate-400 mt-1">Customize visual theme, dashboard telemetry refresh, demo mode simulation parameters, and accessibility.</p>
        </div>

        {savedSuccess && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-xs">
            <CheckCircle className="w-4 h-4" />
            <span>Settings Saved</span>
          </span>
        )}
      </div>

      {/* 1. Appearance Settings */}
      <Card className="space-y-4">
        <h3 className="font-semibold text-slate-100 text-base">1. Appearance & Theme Preferences</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400">Color Mode Theme</label>
            <div className="flex gap-2">
              <button
                onClick={() => handleSave({ ...settings, theme: 'dark' })}
                className={`flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg border text-xs font-mono transition-all ${
                  settings.theme === 'dark' ? 'border-cyan-400 bg-cyan-500/10 text-cyan-400 font-bold' : 'border-slate-800 bg-slate-950 text-slate-400'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>Dark (Cyber Infra)</span>
              </button>

              <button
                onClick={() => handleSave({ ...settings, theme: 'light' })}
                className={`flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg border text-xs font-mono transition-all ${
                  settings.theme === 'light' ? 'border-cyan-400 bg-cyan-500/10 text-cyan-400 font-bold' : 'border-slate-800 bg-slate-950 text-slate-400'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>Light Mode</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400">Dashboard Refresh Rate</label>
            <select
              value={settings.dashboardRefreshInterval}
              onChange={(e) => handleSave({ ...settings, dashboardRefreshInterval: parseInt(e.target.value) })}
              className="w-full p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
            >
              <option value={1}>Every 1 Second (High Frequency)</option>
              <option value={5}>Every 5 Seconds (Standard)</option>
              <option value={10}>Every 10 Seconds</option>
              <option value={0}>Manual Refresh Only</option>
            </select>
          </div>
        </div>
      </Card>

      {/* 2. Demo Mode Simulation Controls */}
      <Card className="space-y-4">
        <h3 className="font-semibold text-slate-100 text-base">2. Local Demo Simulation Mode Parameters</h3>

        <div className="space-y-3">
          <label className="flex items-center justify-between p-3 rounded-lg border border-slate-800 bg-slate-950 text-xs font-mono text-slate-300 cursor-pointer">
            <span>Simulate Real-Time Inference Traffic Stream</span>
            <input
              type="checkbox"
              checked={settings.demoMode.simulateTraffic}
              onChange={(e) => handleSave({ ...settings, demoMode: { ...settings.demoMode, simulateTraffic: e.target.checked } })}
              className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500/30"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-lg border border-slate-800 bg-slate-950 text-xs font-mono text-slate-300 cursor-pointer">
            <span>Simulate Feature Drift Alerts (PSI &gt;= 0.25)</span>
            <input
              type="checkbox"
              checked={settings.demoMode.simulateDriftAlerts}
              onChange={(e) => handleSave({ ...settings, demoMode: { ...settings.demoMode, simulateDriftAlerts: e.target.checked } })}
              className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500/30"
            />
          </label>
        </div>
      </Card>

      {/* 3. Data Export & Local Reset */}
      <Card className="space-y-4">
        <h3 className="font-semibold text-slate-100 text-base">3. Local Storage & Data Management</h3>

        <div className="flex flex-wrap gap-4">
          <Button variant="outline" size="sm" onClick={handleExportState} leftIcon={<Download className="w-4 h-4" />}>
            Export Local Config JSON
          </Button>

          <Button variant="danger" size="sm" onClick={handleResetState} leftIcon={<Trash2 className="w-4 h-4" />}>
            Reset Factory Demo State
          </Button>
        </div>
      </Card>
    </div>
  );
}
