/** @file BusinessCase artifact type — @babok BABOK v3 §10.5.1 */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface BusinessCasePayload {
  problemStatement: string;
  proposedSolutionSummary: string;
  expectedBenefits: {
    tangible: { description: string; valueVND?: number; valueUSD?: number }[];
    intangible: string[];
  };
  costs: { capex: number; opex: number; currency: 'VND' | 'USD' | 'EUR' };
  roi: { breakEvenMonths: number; npv?: number; irrPercent?: number };
  risks: string[];
  recommendation: 'Approve' | 'Conditional' | 'Reject';
  recommendationReasoning: string;
}

export function makeBusinessCase(
  payload: BusinessCasePayload,
  producedByTask: string,
  perspective: BABOKPerspective = 'BusinessArchitecture'
): Artifact {
  return buildArtifact({
    type: 'BusinessCase',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
