/** @file RiskMatrix artifact — SA §6.3 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface RiskEntry {
  id: string;
  description: string;
  category: 'Regulatory' | 'Technical' | 'Organizational' | 'Market' | 'Stakeholder';
  probability: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  exposure: 'Critical' | 'High' | 'Medium' | 'Low';
  mitigation: string;
  owner: string;
}

export interface RiskMatrixPayload {
  risks: readonly RiskEntry[];
}

export function makeRiskMatrix(
  payload: RiskMatrixPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'RiskMatrix',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
