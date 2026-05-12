/** @file RACIMatrix artifact — BAPM §3.3 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface RACIRow {
  decisionOrActivity: string;
  responsible: readonly string[];
  accountable: string;
  consulted: readonly string[];
  informed: readonly string[];
}

export interface RACIMatrixPayload {
  rows: readonly RACIRow[];
  scopeNote: string;
}

export function makeRACIMatrix(
  payload: RACIMatrixPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'RACIMatrix',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
