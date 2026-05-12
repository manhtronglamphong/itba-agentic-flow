/** @file KPIFramework artifact — primary Value dimension artifact */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type {
  BABOKPerspective,
  KPIDefinition,
} from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface KPIFrameworkPayload {
  kpis: readonly KPIDefinition[];
  measurementCadence: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';
  reportingChannel: string;
  baselineSource: string;
}

export function makeKPIFramework(
  payload: KPIFrameworkPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'KPIFramework',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
