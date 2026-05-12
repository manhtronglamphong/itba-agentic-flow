/** @file CurrentStateAssessment artifact — SA §6.1 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface CurrentStateAssessmentPayload {
  organizationalContextSummary: string;
  currentCapabilities: string[];
  painPoints: { description: string; severity: 'High' | 'Medium' | 'Low' }[];
  asIsProcessReferences: string[];
  baselinedKPIs: { metric: string; value: string }[];
  rootCausesIdentified: string[];
  stakeholderViewpoints: { role: string; viewpoint: string }[];
}

export function makeCurrentStateAssessment(
  payload: CurrentStateAssessmentPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'CurrentStateAssessment',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
