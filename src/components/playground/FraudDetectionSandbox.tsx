'use client';

import React, { useState } from 'react';
import { runFraudInference, FraudInput, FraudInferenceResult } from '@/lib/inference/fraudEngine';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { BarChart } from '@/components/charts/BarChart';
import { Play, RotateCcw, ShieldAlert, Cpu } from 'lucide-react';

const DEFAULT_INPUT: FraudInput = {
  transactionAmount: 1450,
  transactionVelocity1h: 8,
  distanceFromHomeKm: 420,
  deviceRiskScore: 0.82,
  timeSinceLastTxnMinutes: 3,
  foreignCountryTxn: true,
  isHighRiskMerchant: true,
  priorChargebackCount: 2,
};

export const FraudDetectionSandbox: React.FC = () => {
  const [input, setInput] = useState<FraudInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<FraudInferenceResult>(() => runFraudInference(DEFAULT_INPUT));
  const [isExecuting, setIsExecuting] = useState(false);

  const handleRunInference = () => {
    setIsExecuting(true);
    setTimeout(() => {
      const res = runFraudInference(input);
      setResult(res);
      setIsExecuting(false);
    }, 200);
  };

  const handleReset = () => {
    setInput(DEFAULT_INPUT);
    setResult(runFraudInference(DEFAULT_INPUT));
  };

  const shapChartData = result.shapValues.map(s => ({
    label: s.label,
    value: Math.abs(s.value),
    subValue: `${s.value > 0 ? '+' : '-'}${s.contributionPct}%`,
    color: s.value > 0 ? '#f43f5e' : '#10b981',
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Input Parameter Controls */}
      <Card className="lg:col-span-5 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-slate-100">Transaction Inputs</h3>
          </div>
          <Button variant="ghost" size="sm" onClick={handleReset} leftIcon={<RotateCcw className="w-3.5 h-3.5" />}>
            Reset
          </Button>
        </div>

        <div className="space-y-4">
          <Slider
            label="Transaction Amount ($)"
            value={input.transactionAmount}
            min={10}
            max={10000}
            step={50}
            unit="$"
            onChange={(val) => setInput({ ...input, transactionAmount: val })}
          />

          <Slider
            label="1-Hour Transaction Velocity"
            value={input.transactionVelocity1h}
            min={1}
            max={25}
            step={1}
            unit="txns/hr"
            onChange={(val) => setInput({ ...input, transactionVelocity1h: val })}
          />

          <Slider
            label="Distance from Home Base (km)"
            value={input.distanceFromHomeKm}
            min={0}
            max={5000}
            step={50}
            unit="km"
            onChange={(val) => setInput({ ...input, distanceFromHomeKm: val })}
          />

          <Slider
            label="Client Device Anomaly Score"
            value={input.deviceRiskScore}
            min={0}
            max={1}
            step={0.05}
            onChange={(val) => setInput({ ...input, deviceRiskScore: val })}
          />

          <Slider
            label="Time Since Last Transaction"
            value={input.timeSinceLastTxnMinutes}
            min={1}
            max={1440}
            step={5}
            unit="mins"
            onChange={(val) => setInput({ ...input, timeSinceLastTxnMinutes: val })}
          />

          <div className="grid grid-cols-2 gap-3 pt-2">
            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-800 bg-slate-950/60 text-xs font-medium text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={input.foreignCountryTxn}
                onChange={(e) => setInput({ ...input, foreignCountryTxn: e.target.checked })}
                className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500/30"
              />
              <span>Cross-Border Flag</span>
            </label>

            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-800 bg-slate-950/60 text-xs font-medium text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={input.isHighRiskMerchant}
                onChange={(e) => setInput({ ...input, isHighRiskMerchant: e.target.checked })}
                className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500/30"
              />
              <span>High Risk MCC</span>
            </label>
          </div>
        </div>

        <Button onClick={handleRunInference} isLoading={isExecuting} className="w-full" leftIcon={<Play className="w-4 h-4 fill-current" />}>
          Run Local Inference Pass
        </Button>
      </Card>

      {/* Right Model Inference Output */}
      <Card glow className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">Local Inference Output</span>
            <h3 className="text-lg font-bold text-slate-100">Fraud Risk Evaluation</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400">Latency: <span className="text-cyan-400">{result.latencyMs}ms</span></span>
            <StatusIndicator status={result.riskCategory === 'CRITICAL' || result.riskCategory === 'HIGH' ? 'Critical' : result.riskCategory === 'MEDIUM' ? 'Warning' : 'Normal'} showText />
          </div>
        </div>

        {/* Primary Metric Score Meter */}
        <div className="grid grid-cols-3 gap-4 p-4 rounded-xl border border-slate-800 bg-slate-950/80">
          <div>
            <span className="text-xs text-slate-400 font-mono">Fraud Score</span>
            <div className="text-3xl font-extrabold font-mono text-rose-400">{result.fraudScore.toFixed(4)}</div>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-mono">Risk Level</span>
            <div className="text-xl font-bold font-mono text-slate-100">{result.riskCategory}</div>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-mono">Action</span>
            <div className="text-xl font-bold font-mono text-cyan-400">{result.recommendation}</div>
          </div>
        </div>

        {/* SHAP Feature Contribution Chart */}
        <div>
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Feature SHAP Contributions</h4>
          <BarChart data={shapChartData} horizontal />
        </div>

        {/* Pipeline Execution Breakdown */}
        <div className="pt-2 border-t border-slate-800/80 space-y-2">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">Triton Execution Pipeline Steps</span>
          <div className="space-y-1">
            {result.processingPipeline.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span className="w-4 h-4 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center text-[10px]">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};
