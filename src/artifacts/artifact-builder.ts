/**
 * @file Artifact Builder — common factory for typed artifacts.
 *
 * Every artifact type module exports a `make*` factory that uses this builder
 * to enforce the BACCM dimension mapping rule.
 */

import {
  type Artifact,
  type ArtifactContent,
  type ArtifactType,
  type ArtifactStatus,
  type BACCMTraceabilityLink,
  type ValidationStatus,
  ArtifactBACCMMapping,
  validateArtifactBACCMMapping,
} from '../core/babok-artifact-contract.js';
import type {
  BACCMDimensionKey,
  BABOKPerspective,
  Evidence,
} from '../core/baccm-ontology.js';

export interface ArtifactBuilderInput {
  type: ArtifactType;
  producedByTask: string;
  perspectiveFormat: BABOKPerspective;
  payload: Record<string, unknown>;
  renderingFormat?: ArtifactContent['renderingFormat'];
  /** Optional override — defaults to ArtifactBACCMMapping[type]. */
  baccmDimensionsAddressed?: readonly BACCMDimensionKey[];
  consumedByTasks?: readonly string[];
  evidence?: readonly Evidence[];
  description?: string;
  filesystemPath?: string;
  status?: ArtifactStatus;
  validationStatus?: ValidationStatus;
  traceability?: readonly BACCMTraceabilityLink[];
}

/**
 * Build a typed Artifact. Validates BACCM dimension mapping; throws if invalid.
 */
export function buildArtifact(input: ArtifactBuilderInput): Artifact {
  const dimensions =
    input.baccmDimensionsAddressed ?? ArtifactBACCMMapping[input.type];
  if (!dimensions || dimensions.length === 0) {
    throw new Error(
      `ArtifactBuilder: type '${input.type}' has no BACCM dimension mapping. Update ArtifactBACCMMapping in babok-artifact-contract.ts.`
    );
  }

  const content: ArtifactContent = input.renderingFormat
    ? {
        kind: input.type,
        payload: input.payload,
        renderingFormat: input.renderingFormat,
      }
    : { kind: input.type, payload: input.payload };

  const now = new Date().toISOString();
  const artifact: Artifact = input.filesystemPath
    ? {
        id: `${input.type}-${generateShortId()}`,
        type: input.type,
        status: input.status ?? 'Draft',
        producedByTask: input.producedByTask,
        consumedByTasks: input.consumedByTasks ?? [],
        baccmDimensionsAddressed: dimensions,
        traceability: input.traceability ?? [],
        validationStatus: input.validationStatus ?? 'Unverified',
        perspectiveFormat: input.perspectiveFormat,
        content,
        evidence: input.evidence ?? [],
        createdAt: now,
        updatedAt: now,
        version: 1,
        description: input.description ?? '',
        filesystemPath: input.filesystemPath,
      }
    : {
        id: `${input.type}-${generateShortId()}`,
        type: input.type,
        status: input.status ?? 'Draft',
        producedByTask: input.producedByTask,
        consumedByTasks: input.consumedByTasks ?? [],
        baccmDimensionsAddressed: dimensions,
        traceability: input.traceability ?? [],
        validationStatus: input.validationStatus ?? 'Unverified',
        perspectiveFormat: input.perspectiveFormat,
        content,
        evidence: input.evidence ?? [],
        createdAt: now,
        updatedAt: now,
        version: 1,
        description: input.description ?? '',
      };

  if (!validateArtifactBACCMMapping(artifact)) {
    throw new Error(
      `ArtifactBuilder: invalid BACCM dimension mapping for type '${input.type}'.`
    );
  }
  return artifact;
}

function generateShortId(): string {
  return Math.random().toString(36).slice(2, 10);
}
