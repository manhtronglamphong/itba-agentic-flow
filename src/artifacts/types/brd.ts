/** @file BRD artifact — Business Requirements Document */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface BRDPayload {
  executiveSummary: string;
  businessNeed: string;
  scopeIn: readonly string[];
  scopeOut: readonly string[];
  stakeholders: readonly { role: string; involvement: string }[];
  businessRequirements: readonly { id: string; statement: string; priority: 'Must' | 'Should' | 'Could' | 'Wont' }[];
  successCriteria: readonly string[];
  assumptions: readonly string[];
  constraints: readonly string[];
}

export function makeBRD(
  payload: BRDPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'BRD',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
    filesystemPath: 'workspace/artifacts/BRD.md',
  });
}
