/** @file ProductBacklog artifact — primary artifact for Agile perspective */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import { buildArtifact } from '../artifact-builder.js';

export interface UserStoryItem {
  id: string;
  /** As a {role}, I want {capability}, so that {value} */
  story: string;
  acceptanceCriteria: readonly string[];
  priority: 'Must' | 'Should' | 'Could' | 'Wont';
  estimate?: number;
  /** Trace upward to BACCM Need / Goal. */
  tracedToNeed?: string;
}

export interface ProductBacklogPayload {
  items: readonly UserStoryItem[];
  ordering: 'value' | 'risk' | 'dependency' | 'wsjf';
}

export function makeProductBacklog(
  payload: ProductBacklogPayload,
  producedByTask: string
): Artifact {
  return buildArtifact({
    type: 'ProductBacklog',
    producedByTask,
    perspectiveFormat: 'Agile',
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
