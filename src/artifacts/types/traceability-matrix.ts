/** @file TraceabilityMatrix artifact — RLCM §5.1 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface TraceLink {
  requirementId: string;
  upwardTraces: { type: 'Goal' | 'Objective' | 'Need'; targetId: string }[];
  downwardTraces: { type: 'Solution' | 'Component' | 'Test'; targetId: string }[];
}

export interface TraceabilityMatrixPayload {
  links: readonly TraceLink[];
  orphans: readonly string[];
  coveragePercent: number;
}

export function makeTraceabilityMatrix(
  payload: TraceabilityMatrixPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'TraceabilityMatrix',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
