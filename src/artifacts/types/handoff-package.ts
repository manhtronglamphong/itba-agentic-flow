/** @file HandoffPackage artifact — E&C §4.4 output to delivery team */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface HandoffPackagePayload {
  receivingTeam: string;
  includedArtifacts: readonly string[];
  perspectiveAdapted: boolean;
  openItems: readonly string[];
  contactPoint: string;
}

export function makeHandoffPackage(
  payload: HandoffPackagePayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'HandoffPackage',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
    filesystemPath: 'workspace/artifacts/handoff_pack.md',
  });
}
