/** @file BPMNProcess artifact — Process Modeling output (Mermaid/BPMN-XML) */
import type { Artifact } from '../../core/babok-artifact-contract.js';
import type { BABOKPerspective } from '../../core/baccm-ontology.js';
import { buildArtifact } from '../artifact-builder.js';

export interface BPMNProcessPayload {
  processName: string;
  /** Mermaid `flowchart` block OR BPMN 2.0 XML. */
  diagram: string;
  diagramNotation: 'mermaid' | 'bpmn-xml' | 'plantuml';
  participants: string[];
  triggerEvent: string;
  endEvents: string[];
  decisionPoints: { name: string; conditions: string[] }[];
}

export function makeBPMNProcess(
  payload: BPMNProcessPayload,
  producedByTask: string,
  perspective: BABOKPerspective = 'BusinessProcessManagement'
): Artifact {
  return buildArtifact({
    type: 'BPMNProcess',
    producedByTask,
    perspectiveFormat: perspective,
    payload: payload as unknown as Record<string, unknown>,
    renderingFormat: payload.diagramNotation === 'mermaid' ? 'mermaid' : 'plantuml',
  });
}
