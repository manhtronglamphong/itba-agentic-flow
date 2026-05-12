/**
 * @file E&C Agent — Elicitation and Collaboration
 * @babok BABOK v3 Chapter 4
 */
import type { KnowledgeArea } from '../../../core/baccm-ontology.js';
import type { BABOKTask } from '../../../core/babok-task-contract.js';
import { BaseKnowledgeAreaAgent } from '../../knowledge-area-agent.js';

import { PrepareElicitationTask } from './tasks/prepare-elicitation.js';
import { ConductElicitationTask } from './tasks/conduct-elicitation.js';
import { ConfirmElicitationTask } from './tasks/confirm-elicitation.js';
import { CommunicateBAInfoTask } from './tasks/communicate-ba-info.js';

export class ElicitationCollaborationAgent extends BaseKnowledgeAreaAgent {
  readonly knowledgeArea: KnowledgeArea = 'ElicitationAndCollaboration';
  readonly chapterRef = '§4';
  readonly description =
    'Surfaces, validates, and communicates BA information across stakeholders. ' +
    'Runs concurrently with other KAs whenever stakeholder gaps exist.';

  readonly tasks: readonly BABOKTask[] = [
    PrepareElicitationTask,
    ConductElicitationTask,
    ConfirmElicitationTask,
    CommunicateBAInfoTask,
  ];
}

export const elicitationCollaborationAgent = new ElicitationCollaborationAgent();
