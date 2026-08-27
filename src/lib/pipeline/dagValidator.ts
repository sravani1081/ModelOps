import { PipelineNode, PipelineEdge } from '@/types/pipeline';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  executionOrder: string[]; // Node IDs in topological order
}

export function validatePipelineDAG(nodes: PipelineNode[], edges: PipelineEdge[]): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (nodes.length === 0) {
    return {
      isValid: false,
      errors: ['Pipeline canvas contains no nodes.'],
      warnings: [],
      executionOrder: [],
    };
  }

  // Build Adjacency List & In-degree map
  const adj = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  nodes.forEach(n => {
    adj.set(n.id, []);
    inDegree.set(n.id, 0);
  });

  edges.forEach(edge => {
    if (!adj.has(edge.source)) {
      errors.push(`Edge references non-existent source node: ${edge.source}`);
      return;
    }
    if (!adj.has(edge.target)) {
      errors.push(`Edge references non-existent target node: ${edge.target}`);
      return;
    }
    adj.get(edge.source)!.push(edge.target);
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
  });

  // Kahn's Algorithm for Topological Sort & Cycle Detection
  const queue: string[] = [];
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) {
      queue.push(nodeId);
    }
  });

  const executionOrder: string[] = [];
  while (queue.length > 0) {
    const u = queue.shift()!;
    executionOrder.push(u);

    const neighbors = adj.get(u) || [];
    neighbors.forEach(v => {
      inDegree.set(v, inDegree.get(v)! - 1);
      if (inDegree.get(v) === 0) {
        queue.push(v);
      }
    });
  }

  if (executionOrder.length !== nodes.length) {
    errors.push('CYCLIC DEPENDENCY DETECTED: Pipeline DAG contains a circular feedback loop.');
  }

  // Check for orphan nodes
  nodes.forEach(n => {
    const hasIncoming = edges.some(e => e.target === n.id);
    const hasOutgoing = edges.some(e => e.source === n.id);
    if (!hasIncoming && !hasOutgoing && nodes.length > 1) {
      warnings.push(`Node "${n.label}" (${n.id}) is disconnected from the DAG flow.`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    executionOrder: errors.length === 0 ? executionOrder : [],
  };
}
