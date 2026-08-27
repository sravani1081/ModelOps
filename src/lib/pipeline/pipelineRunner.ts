import { Pipeline, PipelineNode, PipelineExecutionLog } from '@/types/pipeline';
import { validatePipelineDAG } from './dagValidator';

export interface PipelineExecutionState {
  pipelineId: string;
  isExecuting: boolean;
  currentNodeId: string | null;
  nodes: PipelineNode[];
  logs: PipelineExecutionLog[];
  status: 'Idle' | 'Running' | 'Completed' | 'Failed';
  progressPct: number;
}

export type StepCallback = (state: PipelineExecutionState) => void;

export async function simulatePipelineRun(
  pipeline: Pipeline,
  onUpdate: StepCallback
): Promise<PipelineExecutionState> {
  const validation = validatePipelineDAG(pipeline.nodes, pipeline.edges);

  if (!validation.isValid) {
    const errorLogs: PipelineExecutionLog[] = validation.errors.map(err => ({
      timestamp: new Date().toISOString(),
      nodeId: 'SYSTEM',
      level: 'ERROR',
      message: err,
    }));

    const failedState: PipelineExecutionState = {
      pipelineId: pipeline.id,
      isExecuting: false,
      currentNodeId: null,
      nodes: pipeline.nodes.map(n => ({ ...n, status: 'failed' })),
      logs: [...pipeline.executionLogs, ...errorLogs],
      status: 'Failed',
      progressPct: 0,
    };

    onUpdate(failedState);
    return failedState;
  }

  const updatedNodes: PipelineNode[] = pipeline.nodes.map(n => ({ ...n, status: 'idle' }));
  let logs: PipelineExecutionLog[] = [
    {
      timestamp: new Date().toISOString(),
      nodeId: 'ORCHESTRATOR',
      level: 'INFO',
      message: `Initiating pipeline run for "${pipeline.name}". Execution order: [${validation.executionOrder.join(' -> ')}]`,
    },
  ];

  let state: PipelineExecutionState = {
    pipelineId: pipeline.id,
    isExecuting: true,
    currentNodeId: null,
    nodes: updatedNodes,
    logs,
    status: 'Running',
    progressPct: 0,
  };

  onUpdate(state);

  const totalSteps = validation.executionOrder.length;

  for (let i = 0; i < totalSteps; i++) {
    const nodeId = validation.executionOrder[i];
    const nodeIndex = updatedNodes.findIndex(n => n.id === nodeId);
    if (nodeIndex === -1) continue;

    const node = updatedNodes[nodeIndex];
    node.status = 'running';

    state = {
      ...state,
      currentNodeId: nodeId,
      nodes: [...updatedNodes],
      logs: [
        ...state.logs,
        {
          timestamp: new Date().toISOString(),
          nodeId,
          level: 'INFO',
          message: `Executing node "${node.label}" [${node.type.toUpperCase()}]...`,
        },
      ],
      progressPct: Math.round(((i) / totalSteps) * 100),
    };
    onUpdate(state);

    // Simulate async node work duration (300ms - 700ms)
    await new Promise(res => setTimeout(res, 400));

    const stepMs = Math.round(150 + Math.random() * 350);
    node.status = 'success';
    node.executionTimeMs = stepMs;

    state = {
      ...state,
      nodes: [...updatedNodes],
      logs: [
        ...state.logs,
        {
          timestamp: new Date().toISOString(),
          nodeId,
          level: 'INFO',
          message: `Node "${node.label}" completed successfully in ${stepMs}ms. Artifact generated.`,
        },
      ],
      progressPct: Math.round(((i + 1) / totalSteps) * 100),
    };
    onUpdate(state);
  }

  // Pipeline Completion
  state = {
    ...state,
    isExecuting: false,
    currentNodeId: null,
    status: 'Completed',
    logs: [
      ...state.logs,
      {
        timestamp: new Date().toISOString(),
        nodeId: 'ORCHESTRATOR',
        level: 'INFO',
        message: `Pipeline execution for "${pipeline.name}" finished cleanly with 100% success.`,
      },
    ],
    progressPct: 100,
  };

  onUpdate(state);
  return state;
}
