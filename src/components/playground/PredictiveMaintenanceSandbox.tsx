'use client';

import React, { useState } from 'react';
import { runMaintenanceInference, PredictiveMaintenanceInput, PredictiveMaintenanceResult } from '@/lib/inference/maintenanceEngine';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { LineChart } from '@/components/charts/LineChart';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Activity, Play, Wrench, AlertTriangle } from 'lucide-react';

const DEFAULT_INPUT: PredictiveMaintenanceInput = {
  vibrationRmsHz: 12.8,
  temperatureCelsius: 94.5,
  operatingHours: 14200,
  pressurePsi: 55,
  acousticEmissionDb: 78,
};

export const PredictiveMaintenanceSandbox: React.FC = () => {
  const [input, setInput] = useState<PredictiveMaintenanceInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<PredictiveMaintenanceResult>(() => runMaintenanceInference(DEFAULT_INPUT));

  const handleRun = () => {
    setResult(runMaintenanceInference(input));
  };

  const rulChartSeries = [
    {
      name: 'Failure Probability (%)',
      color: '#f43f5e',
      data: result.rulCurve.map(pt => ({ x: `+${pt.hoursAhead}h`, y: pt.failureProbabilityPct })),
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <Card className="lg:col-span-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-slate-100">Telemetry Inputs</h3>
          </div>
          <StatusIndicator status={result.status === 'CRITICAL' ? 'Critical' : result.status === 'WARNING' ? 'Warning' : 'Normal'} />
        </div>

        <div className="space-y-4">
          <Slider
            label="Rotor Vibration RMS (Hz)"
            value={input.vibrationRmsHz}
            min={0.5}
            max={20.0}
            step={0.5}
            unit="Hz"
            onChange={(val) => setInput({ ...input, vibrationRmsHz: val })}
          />

          <Slider
            label="Bearing Temp (°C)"
            value={input.temperatureCelsius}
            min={20}
            max={120}
            step={1}
            unit="°C"
            onChange={(val) => setInput({ ...input, temperatureCelsius: val })}
          />

          <Slider
            label="Cumulative Operating Hours"
            value={input.operatingHours}
            min={100}
            max={20000}
            step={500}
            unit="hrs"
            onChange={(val) => setInput({ ...input, operatingHours: val })}
          />

          <Slider
            label="Cooling Line Pressure (PSI)"
            value={input.pressurePsi}
            min={30}
            max={160}
            step={5}
            unit="PSI"
            onChange={(val) => setInput({ ...input, pressurePsi: val })}
          />
        </div>

        <Button onClick={handleRun} className="w-full" leftIcon={<Play className="w-4 h-4 fill-current" />}>
          Recalculate RUL & Degradation
        </Button>
      </Card>

      <Card glow className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">Local IoT Model Output</span>
            <h3 className="text-lg font-bold text-slate-100">AeroPulse Equipment Health</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Latency: <span className="text-cyan-400">{result.latencyMs}ms</span></span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <GaugeChart
            value={result.healthScore}
            label="Equipment Health"
            color={result.healthScore > 70 ? '#10b981' : result.healthScore > 35 ? '#f59e0b' : '#f43f5e'}
          />

          <div className="space-y-4">
            <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/80 space-y-1">
              <span className="text-xs text-slate-400 font-mono">Estimated RUL</span>
              <div className="text-3xl font-extrabold font-mono text-cyan-400">
                {result.remainingUsefulLifeHours.toLocaleString()} <span className="text-sm font-normal text-slate-400">hours</span>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/80 space-y-1">
              <span className="text-xs text-slate-400 font-mono">Failure Probability</span>
              <div className="text-2xl font-bold font-mono text-rose-400">
                {(result.failureProbability * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Action Box */}
        <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono space-y-1">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Prescriptive Maintenance Order</span>
          </div>
          <p className="leading-relaxed text-slate-300">{result.recommendedAction}</p>
        </div>

        {/* RUL Failure Extrapolation Curve */}
        <div>
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">500-Hour Failure Extrapolation Curve</h4>
          <LineChart series={rulChartSeries} height={180} yUnit="%" />
        </div>
      </Card>
    </div>
  );
};
