/** @file SRS artifact — Software Requirements Specification (IEEE-830) */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface SRSPayload {
  functionalRequirements: readonly {
    id: string;
    statement: string;
    priority: 'Must' | 'Should' | 'Could' | 'Wont';
    tracedToNeed?: string;
  }[];
  nonFunctionalRequirements: readonly {
    id: string;
    category: 'Performance' | 'Security' | 'Usability' | 'Reliability' | 'Compliance';
    statement: string;
    metric: string;
  }[];
  externalInterfaces: readonly { name: string; description: string }[];
  dataRequirements: readonly { entity: string; attributes: string[] }[];
}

export function makeSRS(
  payload: SRSPayload,
  producedByTask: string,
  perspective: BABOKPerspective = 'InformationTechnology'
): Artifact {
  return buildArtifact({
    type: 'SRS',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
    filesystemPath: 'workspace/artifacts/SRS.md',
  });
}
