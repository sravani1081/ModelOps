'use client';

import React, { useState } from 'react';
import { INITIAL_EXPERIMENTS } from '@/data/experimentsData';
import { ExperimentRun } from '@/types/experiment';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { LineChart } from '@/components/charts/LineChart';
import { Play, Plus, RefreshCw, Layers, Terminal, Sparkles, Filter } from 'lucide-react';

export default function ExperimentsPage() {
  const [experiments, setExperiments] = useState<ExperimentRun[]>(INITIAL_EXPERIMENTS);
  const [selectedExpId, setSelectedExpId] = useState<string>(INITIAL_EXPERIMENTS[0].id);
  const [isLaunchModalOpen, setIsLaunchModalOpen] = useState(false);

  // New Experiment Form State
  const [newRunName, setNewRunName] = useState('ResNet-50 Micro-Crack Defect Fine-Tune');
  const [newModelName, setNewModelName] = useState('VisualDefect ResNet-50');
  const [newLearningRate, setNewLearningRate] = useState(0.001);
  const [newBatchSize, setNewBatchSize] = useState(128);
  const [newEpochs, setNewEpochs] = useState(20);
  const [isTrainingProgress, setIsTrainingProgress] = useState(false);
  const [trainingProgressPct, setTrainingProgressPct] = useState(0);

  const selectedExp = experiments.find(e => e.id === selectedExpId) || experiments[0];

  const handleLaunchExperiment = async () => {
    setIsTrainingProgress(true);
    setTrainingProgressPct(0);

    for (let i = 1; i <= 10; i++) {
      await new Promise(r => setTimeout(r, 200));
      setTrainingProgressPct(i * 10);
    }

    const createdRun: ExperimentRun = {
      id: `exp-run-${Date.now().toString().slice(-4)}`,
      name: newRunName,
      experimentGroup: 'Custom Hyperparameter Tuning',
      modelName: newModelName,
      status: 'Completed',
      user: 'demo.engineer@mlsystems.io',
      startTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
      durationSeconds: 840,
      hyperparameters: {
        learningRate: newLearningRate,
        batchSize: newBatchSize,
        optimizer: 'AdamW',
        weightDecay: 0.01,
        epochs: newEpochs,
        warmupSteps: 200,
        dropout: 0.1,
        architecture: 'Custom PyTorch Pipeline',
      },
      finalMetrics: {
        trainLoss: 0.038,
        valLoss: 0.042,
        valAccuracy: 0.985,
        f1Score: 0.978,
      },
      epochsData: Array.from({ length: newEpochs }, (_, idx) => ({
        epoch: idx + 1,
        trainLoss: parseFloat((0.5 * Math.exp(-idx * 0.25) + 0.03).toFixed(3)),
        valLoss: parseFloat((0.52 * Math.exp(-idx * 0.22) + 0.04).toFixed(3)),
        trainAccuracy: parseFloat((0.8 + 0.19 * (1 - Math.exp(-idx * 0.25))).toFixed(3)),
        valAccuracy: parseFloat((0.79 + 0.19 * (1 - Math.exp(-idx * 0.22))).toFixed(3)),
      })),
      datasetVersion: 'ds-custom-v1.0',
      commitHash: 'c991a0f',
      hardwareConfig: '4x NVIDIA RTX 4090',
      notes: 'Custom training run launched from Experiment Tracker Dashboard.',
    };

    setExperiments([createdRun, ...experiments]);
    setSelectedExpId(createdRun.id);
    setIsTrainingProgress(false);
    setIsLaunchModalOpen(false);
  };

  const lossChartSeries = [
    {
      name: 'Train Loss',
      color: '#3b82f6',
      data: selectedExp.epochsData.map(e => ({ x: `E${e.epoch}`, y: e.trainLoss })),
    },
    {
      name: 'Val Loss',
      color: '#f43f5e',
      data: selectedExp.epochsData.map(e => ({ x: `E${e.epoch}`, y: e.valLoss })),
    },
  ];

  const accuracyChartSeries = [
    {
      name: 'Val Accuracy',
      color: '#10b981',
      data: selectedExp.epochsData.map(e => ({ x: `E${e.epoch}`, y: e.valAccuracy })),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Badge variant="purple">MLflow Compatible</Badge>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-2">Experiment Tracker</h1>
          <p className="text-sm text-slate-400 mt-1">Track training runs, compare hyperparameters, and inspect validation loss curves.</p>
        </div>

        <Button onClick={() => setIsLaunchModalOpen(true)} leftIcon={<Plus className="w-4 h-4" />}>
          Launch New Experiment
        </Button>
      </div>

      {/* Experiments Table & Selected Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Run List */}
        <Card className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">Experiment Runs ({experiments.length})</h3>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar">
            {experiments.map((exp) => {
              const isSelected = exp.id === selectedExpId;
              return (
                <div
                  key={exp.id}
                  onClick={() => setSelectedExpId(exp.id)}
                  className={`p-3.5 rounded-xl border backdrop-blur-md cursor-pointer transition-all ${
                    isSelected ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10' : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-cyan-400">{exp.id}</span>
                    <StatusIndicator status={exp.status === 'Completed' ? 'Completed' : exp.status === 'Running' ? 'Running' : 'Failed'} />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-100 mt-1">{exp.name}</h4>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mt-3 pt-2 border-t border-slate-800/80">
                    <span>Accuracy: <strong className="text-emerald-400">{(exp.finalMetrics.valAccuracy * 100).toFixed(1)}%</strong></span>
                    <span>Loss: <strong className="text-rose-400">{exp.finalMetrics.valLoss}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Right Run Detailed Inspector */}
        <Card glow className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">{selectedExp.experimentGroup}</span>
              <h3 className="text-xl font-bold text-slate-100 mt-0.5">{selectedExp.name}</h3>
            </div>
            <StatusIndicator status={selectedExp.status === 'Completed' ? 'Completed' : 'Running'} />
          </div>

          {/* Hyperparameters Grid */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Hyperparameter Configuration</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Learning Rate</span>
                <span className="text-cyan-400 font-bold">{selectedExp.hyperparameters.learningRate}</span>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Batch Size</span>
                <span className="text-slate-200 font-bold">{selectedExp.hyperparameters.batchSize}</span>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Optimizer</span>
                <span className="text-purple-400 font-bold">{selectedExp.hyperparameters.optimizer}</span>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Epochs</span>
                <span className="text-emerald-400 font-bold">{selectedExp.hyperparameters.epochs}</span>
              </div>
            </div>
          </div>

          {/* Loss Epoch Charts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Train vs Val Loss Curve</h4>
              <LineChart series={lossChartSeries} height={180} />
            </div>

            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Validation Accuracy Curve</h4>
              <LineChart series={accuracyChartSeries} height={180} />
            </div>
          </div>

          {/* Notes & Run Metadata */}
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
            <span className="text-slate-500">Run Notes:</span>
            <p className="font-sans text-slate-300">{selectedExp.notes}</p>
          </div>
        </Card>
      </div>

      {/* Launch Experiment Modal */}
      <Modal
        isOpen={isLaunchModalOpen}
        onClose={() => setIsLaunchModalOpen(false)}
        title="Launch Simulated Training Run"
      >
        <div className="space-y-4 font-mono text-xs">
          <div className="space-y-1">
            <label className="text-slate-300">Run Name</label>
            <input
              type="text"
              value={newRunName}
              onChange={(e) => setNewRunName(e.target.value)}
              className="w-full p-2.5 rounded border border-slate-800 bg-slate-950 text-slate-100 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-slate-300">Learning Rate</label>
              <input
                type="number"
                step="0.0001"
                value={newLearningRate}
                onChange={(e) => setNewLearningRate(parseFloat(e.target.value))}
                className="w-full p-2.5 rounded border border-slate-800 bg-slate-950 text-cyan-400 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300">Batch Size</label>
              <input
                type="number"
                value={newBatchSize}
                onChange={(e) => setNewBatchSize(parseInt(e.target.value))}
                className="w-full p-2.5 rounded border border-slate-800 bg-slate-950 text-slate-100 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          {isTrainingProgress && (
            <div className="space-y-1 pt-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Training Progress...</span>
                <span>{trainingProgressPct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400 transition-all duration-200" style={{ width: `${trainingProgressPct}%` }} />
              </div>
            </div>
          )}

          <Button
            onClick={handleLaunchExperiment}
            isLoading={isTrainingProgress}
            className="w-full mt-4"
            leftIcon={<Play className="w-4 h-4 fill-current" />}
          >
            Start Training Run
          </Button>
        </div>
      </Modal>
    </div>
  );
}
