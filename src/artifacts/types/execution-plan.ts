/** @file ExecutionPlan artifact — output of BAPM-3.1 + execution-planner */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface ExecutionPlanPayload {
  approachType: 'Predictive' | 'Adaptive' | 'Hybrid';
  approachRationale: string;
  taskRefs: readonly string[];
  totalEstimatedEffort: string;
  iterationLoops: readonly { from: string; to: string; reason: string }[];
  gateOwners: Record<string, string>;
}

export function makeExecutionPlan(
  payload: ExecutionPlanPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'ExecutionPlan',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
