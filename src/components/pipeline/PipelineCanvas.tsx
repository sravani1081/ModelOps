'use client';

import React, { useState } from 'react';
import { Pipeline, PipelineNode, PipelineEdge, PipelineNodeType } from '@/types/pipeline';
import { validatePipelineDAG } from '@/lib/pipeline/dagValidator';
import { simulatePipelineRun, PipelineExecutionState } from '@/lib/pipeline/pipelineRunner';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Play, Plus, Trash2, CheckCircle2, AlertCircle, RefreshCw, Terminal, Layers } from 'lucide-react';

interface PipelineCanvasProps {
  initialPipeline: Pipeline;
}

export const PipelineCanvas: React.FC<PipelineCanvasProps> = ({ initialPipeline }) => {
  const [pipeline, setPipeline] = useState<Pipeline>(initialPipeline);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [executionState, setExecutionState] = useState<PipelineExecutionState | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const selectedNode = pipeline.nodes.find(n => n.id === selectedNodeId);
  const validation = validatePipelineDAG(pipeline.nodes, pipeline.edges);

  const handleRunPipeline = async () => {
    setIsExecuting(true);
    await simulatePipelineRun(pipeline, (state) => {
      setExecutionState(state);
      setPipeline(prev => ({
        ...prev,
        nodes: state.nodes,
        executionLogs: state.logs,
        lastRunStatus: state.status === 'Completed' ? 'Success' : state.status === 'Failed' ? 'Failed' : 'Running',
      }));
    });
    setIsExecuting(false);
  };

  const handleAddNode = (type: PipelineNodeType) => {
    const newId = `node-${Date.now().toString().slice(-4)}`;
    const labelMap: Record<PipelineNodeType, string> = {
      data_source: 'Kafka Streaming Data Ingestion',
      data_cleaner: 'Data Normalizer & Cleaner',
      feature_store: 'Feast Feature Store Sync',
      model_trainer: 'PyTorch Distributed Trainer',
      evaluator: 'ROC-AUC Metrics Evaluator',
      model_registry: 'MLflow Registry Publisher',
      deploy_endpoint: 'Triton Canary Server Endpoint',
      drift_monitor: 'PSI Feature Drift Monitor',
    };

    const newNode: PipelineNode = {
      id: newId,
      type,
      label: labelMap[type] || 'New Node',
      status: 'idle',
      position: { x: 100 + (pipeline.nodes.length * 160) % 600, y: 150 + Math.floor(pipeline.nodes.length / 4) * 100 },
      config: { timeoutSec: 300, gpuAccelerated: true },
    };

    setPipeline(prev => ({ ...prev, nodes: [...prev.nodes, newNode] }));
  };

  const handleDeleteNode = (id: string) => {
    setPipeline(prev => ({
      ...prev,
      nodes: prev.nodes.filter(n => n.id !== id),
      edges: prev.edges.filter(e => e.source !== id && e.target !== id),
    }));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Control Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-800 bg-slate-900/80">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-slate-100">{pipeline.name}</h2>
            <StatusIndicator status={pipeline.lastRunStatus === 'Success' ? 'Success' : pipeline.lastRunStatus === 'Failed' ? 'Failed' : 'Training'} />
          </div>
          <p className="text-xs text-slate-400 mt-1">{pipeline.description}</p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleRunPipeline}
            isLoading={isExecuting}
            disabled={!validation.isValid}
            leftIcon={<Play className="w-4 h-4 fill-current" />}
          >
            Execute Pipeline DAG
          </Button>
        </div>
      </div>

      {/* DAG Validation Warning Bar */}
      {!validation.isValid && (
        <div className="p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs font-mono flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          <div>
            <strong>DAG Validation Errors:</strong> {validation.errors.join(' | ')}
          </div>
        </div>
      )}

      {/* Main Canvas & Palette Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Add Node Palette */}
        <Card className="lg:col-span-3 space-y-4">
          <h3 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">Node Palette</h3>
          <div className="space-y-2">
            {[
              { type: 'data_source', label: '+ Data Source' },
              { type: 'feature_store', label: '+ Feature Store' },
              { type: 'model_trainer', label: '+ Model Trainer' },
              { type: 'evaluator', label: '+ Model Evaluator' },
              { type: 'model_registry', label: '+ Model Registry' },
              { type: 'deploy_endpoint', label: '+ Deploy Endpoint' },
              { type: 'drift_monitor', label: '+ Drift Monitor' },
            ].map(btn => (
              <button
                key={btn.type}
                onClick={() => handleAddNode(btn.type as PipelineNodeType)}
                className="w-full p-2.5 rounded-lg border border-slate-800 bg-slate-950/60 text-xs font-mono text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors text-left"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Center Node DAG Interactive Graph */}
        <Card className="lg:col-span-9 relative min-h-[420px] bg-slate-950/90 border-slate-800 overflow-hidden flex flex-col justify-between">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

          {/* Node Grid Layout */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
            {pipeline.nodes.map((node) => {
              const isSelected = node.id === selectedNodeId;
              const isRunning = node.status === 'running';

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-4 rounded-xl border backdrop-blur-md cursor-pointer transition-all duration-200 relative ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/20'
                      : node.status === 'success'
                      ? 'border-emerald-500/30 bg-slate-900/90'
                      : isRunning
                      ? 'border-purple-500 bg-purple-500/10 animate-pulse'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">{node.type}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeleteNode(node.id); }}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-sm font-semibold text-slate-100 mt-1">{node.label}</h4>

                  <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-slate-500">ID: {node.id}</span>
                    <StatusIndicator status={node.status === 'success' ? 'Success' : node.status === 'running' ? 'Running' : node.status === 'failed' ? 'Failed' : 'Normal'} showPulse={isRunning} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Streaming Execution Log Window */}
          <div className="border-t border-slate-800 bg-slate-950 p-4 font-mono text-xs max-h-40 overflow-y-auto custom-scrollbar space-y-1">
            <div className="flex items-center justify-between text-slate-500 mb-2 border-b border-slate-900 pb-1">
              <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-cyan-400" /> Pipeline Execution Logs</span>
              <span>{pipeline.executionLogs.length} events</span>
            </div>
            {pipeline.executionLogs.map((log, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="text-slate-600 text-[10px]">{log.timestamp.slice(11, 19)}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${log.level === 'ERROR' ? 'bg-rose-500/20 text-rose-400' : 'bg-cyan-500/10 text-cyan-400'}`}>
                  {log.level}
                </span>
                <span className="text-slate-300">[{log.nodeId}] {log.message}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Node Config Drawer */}
      <Drawer
        isOpen={Boolean(selectedNode)}
        onClose={() => setSelectedNodeId(null)}
        title={`Node Configuration: ${selectedNode?.label}`}
      >
        {selectedNode && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-500">Node Identifier:</span>
              <div className="text-slate-200 font-bold">{selectedNode.id}</div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 font-bold">Node Label</label>
              <input
                type="text"
                value={selectedNode.label}
                onChange={(e) => {
                  const val = e.target.value;
                  setPipeline(prev => ({
                    ...prev,
                    nodes: prev.nodes.map(n => n.id === selectedNode.id ? { ...n, label: val } : n),
                  }));
                }}
                className="w-full p-2.5 rounded border border-slate-800 bg-slate-950 text-slate-100 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
