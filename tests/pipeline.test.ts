import { test, describe } from 'node:test';
import assert from 'node:assert';
import { validatePipelineDAG } from '../src/lib/pipeline/dagValidator.ts';
import { PipelineNode, PipelineEdge } from '../src/types/pipeline.ts';

describe('Pipeline DAG Validation Test Suite', () => {
  test('Valid DAG should produce topological execution order', () => {
    const nodes: PipelineNode[] = [
      { id: 'n1', type: 'data_source', label: 'Ingest', status: 'idle', position: { x: 0, y: 0 }, config: {} },
      { id: 'n2', type: 'model_trainer', label: 'Train', status: 'idle', position: { x: 0, y: 0 }, config: {} },
      { id: 'n3', type: 'evaluator', label: 'Eval', status: 'idle', position: { x: 0, y: 0 }, config: {} },
    ];

    const edges: PipelineEdge[] = [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
    ];

    const res = validatePipelineDAG(nodes, edges);
    assert.strictEqual(res.isValid, true);
    assert.deepStrictEqual(res.executionOrder, ['n1', 'n2', 'n3']);
  });

  test('Cyclic graph should fail validation with error message', () => {
    const nodes: PipelineNode[] = [
      { id: 'n1', type: 'data_source', label: 'Node 1', status: 'idle', position: { x: 0, y: 0 }, config: {} },
      { id: 'n2', type: 'model_trainer', label: 'Node 2', status: 'idle', position: { x: 0, y: 0 }, config: {} },
    ];

    const edges: PipelineEdge[] = [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n1' }, // Cycle!
    ];

    const res = validatePipelineDAG(nodes, edges);
    assert.strictEqual(res.isValid, false);
    assert.ok(res.errors.some(e => e.includes('CYCLIC DEPENDENCY DETECTED')));
  });
});
