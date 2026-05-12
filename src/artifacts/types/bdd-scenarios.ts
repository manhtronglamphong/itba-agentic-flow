/** @file BDDScenarios artifact — Gherkin feature scenarios */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface BDDScenario {
  feature: string;
  scenario: string;
  given: readonly string[];
  when: readonly string[];
  then: readonly string[];
  tracedRequirementIds: readonly string[];
}

export interface BDDScenariosPayload {
  scenarios: readonly BDDScenario[];
}

export function makeBDDScenarios(
  payload: BDDScenariosPayload,
  producedByTask: string,
  perspective: BABOKPerspective = 'Agile'
): Artifact {
  return buildArtifact({
    type: 'BDDScenarios',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'gherkin',
    filesystemPath: 'workspace/artifacts/scenarios.feature',
  });
}
