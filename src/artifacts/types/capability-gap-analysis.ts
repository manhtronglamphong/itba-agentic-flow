/** @file CapabilityGapAnalysis artifact — SA §6.1 + §6.4 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface CapabilityGap {
  capabilityName: string;
  currentMaturity: 'None' | 'Initial' | 'Developing' | 'Defined' | 'Optimized';
  targetMaturity: 'Initial' | 'Developing' | 'Defined' | 'Optimized';
  gapDescription: string;
  closingEffort: 'Low' | 'Medium' | 'High';
}

export interface CapabilityGapAnalysisPayload {
  gaps: readonly CapabilityGap[];
}

export function makeCapabilityGapAnalysis(
  payload: CapabilityGapAnalysisPayload,
  producedByTask: string,
  perspective: BABOKPerspective = 'BusinessArchitecture'
): Artifact {
  return buildArtifact({
    type: 'CapabilityGapAnalysis',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
