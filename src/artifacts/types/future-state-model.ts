/** @file FutureStateModel artifact — SA §6.2 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface FutureStateModelPayload {
  desiredCapabilities: string[];
  targetKPIs: { metric: string; targetValue: string; horizon: string }[];
  organizationalAdjustments: string[];
  toBeProcessReferences: string[];
  reachabilityFromCurrent: { feasible: boolean; gaps: string[] };
}

export function makeFutureStateModel(
  payload: FutureStateModelPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'FutureStateModel',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
