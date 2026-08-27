'use client';

import React, { useState } from 'react';
import { ARCHITECTURE_NODES, ArchitectureNode } from '@/data/architectureData';
import { Card } from '@/components/ui/Card';
import { Drawer } from '@/components/ui/Drawer';
import { Cpu, Database, Server, Activity, ArrowRight, Layers, Box } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ArchitectureCanvas: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('arch-triton-server');
  const selectedNode = ARCHITECTURE_NODES.find(n => n.id === selectedNodeId) || ARCHITECTURE_NODES[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Topology Map */}
        <Card className="lg:col-span-8 space-y-6 relative overflow-hidden bg-slate-950/90">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-semibold text-slate-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <span>Interactive Topology Flow (Click Node to Inspect)</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">8 Tier Subsystems</span>
          </div>

          {/* Layered Pipeline Flow */}
          <div className="space-y-6">
            {['Inference', 'Feature Store', 'Registry', 'Training', 'Observability'].map((category) => {
              const nodesInCategory = ARCHITECTURE_NODES.filter(n => n.category === category);
              if (nodesInCategory.length === 0) return null;

              return (
                <div key={category} className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-semibold">{category} Tier</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {nodesInCategory.map((node) => {
                      const isSelected = node.id === selectedNodeId;
                      return (
                        <div
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={cn(
                            'p-3.5 rounded-xl border backdrop-blur-md cursor-pointer transition-all duration-200',
                            isSelected
                              ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/20'
                              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-semibold text-slate-100">{node.name}</h4>
                            <ArrowRight className="w-4 h-4 text-slate-500" />
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-xs font-mono text-slate-400">
                            <span>SLA: <strong className="text-cyan-400">{node.latencyBudget}</strong></span>
                            <span>Cap: <strong className="text-purple-400">{node.throughputCap}</strong></span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Node Spec Inspector Side Panel */}
        <Card glow className="lg:col-span-4 space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">{selectedNode.category} Tier</span>
            <h3 className="text-xl font-bold text-slate-100 mt-1">{selectedNode.name}</h3>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{selectedNode.description}</p>

          <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs">
            <div>
              <span className="text-slate-500 text-[10px]">Latency Budget</span>
              <div className="text-cyan-400 font-bold">{selectedNode.latencyBudget}</div>
            </div>
            <div>
              <span className="text-slate-500 text-[10px]">Throughput Capacity</span>
              <div className="text-purple-400 font-bold">{selectedNode.throughputCap}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Sub-Component Modules</h4>
            <div className="space-y-1">
              {selectedNode.subComponents.map((sub, idx) => (
                <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800/80 text-xs font-mono text-slate-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>{sub}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Technologies Used</h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.technologies.map((tech, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-xs font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
