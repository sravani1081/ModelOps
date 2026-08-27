'use client';

import React, { useState } from 'react';
import { runNlpInference, NlpInferenceResult } from '@/lib/inference/nlpEngine';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { MessageSquare, Play, Sparkles, Tag } from 'lucide-react';

const SAMPLE_PROMPTS = [
  "The ML Systems feature store is amazingly fast! Reduced our p99 latency to 0.4ms.",
  "I am extremely disappointed with the billing department. Our invoice was charged twice!",
  "How do I setup a custom ONNX execution provider in Triton inference server?",
];

export const SentimentSandbox: React.FC = () => {
  const [textInput, setTextInput] = useState(SAMPLE_PROMPTS[0]);
  const [result, setResult] = useState<NlpInferenceResult>(() => runNlpInference({ text: SAMPLE_PROMPTS[0] }));
  const [isExecuting, setIsExecuting] = useState(false);

  const handleRun = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setResult(runNlpInference({ text: textInput }));
      setIsExecuting(false);
    }, 150);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Input Text Box */}
      <Card className="lg:col-span-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-slate-100">Input Customer Text</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">{textInput.length} chars</span>
        </div>

        <textarea
          rows={5}
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Type or paste support ticket text..."
          className="w-full rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none custom-scrollbar font-mono leading-relaxed"
        />

        <div className="space-y-2">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">Try Sample Prompts</span>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTextInput(prompt);
                  setResult(runNlpInference({ text: prompt }));
                }}
                className="text-xs text-left p-2 rounded-lg border border-slate-800 bg-slate-950/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors truncate max-w-full"
              >
                "{prompt.slice(0, 45)}..."
              </button>
            ))}
          </div>
        </div>

        <Button onClick={handleRun} isLoading={isExecuting} className="w-full" leftIcon={<Play className="w-4 h-4 fill-current" />}>
          Run DistilBERT Classifier
        </Button>
      </Card>

      {/* Sentiment & Intent Output */}
      <Card glow className="lg:col-span-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">Local NLP Inference</span>
            <h3 className="text-lg font-bold text-slate-100">Sentiment & Intent Analysis</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Latency: <span className="text-cyan-400">{result.latencyMs}ms</span></span>
        </div>

        {/* Primary Classification Result */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-slate-800 bg-slate-950/80">
          <div>
            <span className="text-xs text-slate-400 font-mono">Sentiment Polarity</span>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-2xl font-bold font-mono ${result.sentiment === 'POSITIVE' ? 'text-emerald-400' : result.sentiment === 'NEGATIVE' ? 'text-rose-400' : 'text-slate-300'}`}>
                {result.sentiment}
              </span>
              <span className="text-xs font-mono text-slate-500">({result.sentimentScore})</span>
            </div>
          </div>

          <div>
            <span className="text-xs text-slate-400 font-mono">Confidence Score</span>
            <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">
              {(result.confidenceScore * 100).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Intent Probabilities */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Top Detected Intent</h4>
          <div className="p-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-medium text-sm flex items-center justify-between">
            <span>{result.topIntent}</span>
            <span className="font-mono font-bold">{((result.intents[0]?.probability || 0) * 100).toFixed(0)}%</span>
          </div>

          <div className="space-y-2 pt-1">
            {result.intents.map((intentItem, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>{intentItem.intent}</span>
                  <span>{(intentItem.probability * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${intentItem.probability * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Named Entities Detected */}
        {result.entities.length > 0 && (
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Named Entities Extracted</span>
            <div className="flex flex-wrap gap-2">
              {result.entities.map((entity, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 text-xs font-mono">
                  <Tag className="w-3 h-3 text-purple-400" />
                  <span>{entity.type}: <strong>{entity.text}</strong></span>
                </span>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
