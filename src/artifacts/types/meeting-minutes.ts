/** @file MeetingMinutes artifact — E&C §4.3 output (MOM sign-off) */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface MeetingMinutesPayload {
  meetingDate: string;
  attendees: readonly { role: string; name?: string }[];
  decisions: readonly { decision: string; owner: string }[];
  actionItems: readonly { item: string; owner: string; dueDate: string }[];
  signedOffBy: { role: string; name: string; signedAt: string };
  blockingIssues: readonly string[];
}

export function makeMeetingMinutes(
  payload: MeetingMinutesPayload,
  producedByTask: string,
  perspective: BABOKPerspective
): Artifact {
  return buildArtifact({
    type: 'MeetingMinutes',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: 'markdown',
  });
}
