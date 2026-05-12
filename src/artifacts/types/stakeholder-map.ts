/** @file StakeholderMap artifact — BAPM §3.2 output */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type {
  BABOKPerspective,
  StakeholderProfile,
} from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface StakeholderMapPayload {
  profiles: readonly StakeholderProfile[];
  decisionAuthority: string;
  missingStakeholders: readonly string[];
  hasConflictingInterests: boolean;
}

export function makeStakeholderMap(
  payload: StakeholderMapPayload,
  producedByTask: string,
  perspective: BABOKPerspective = 'BusinessArchitecture'
): Artifact {
  return buildArtifact({
    type: 'StakeholderMap',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
