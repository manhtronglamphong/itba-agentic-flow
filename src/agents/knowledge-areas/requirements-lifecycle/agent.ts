/**
 * @file RLCM Agent — Requirements Life Cycle Management
 * @babok BABOK v3 Chapter 5
 */
import type { KnowledgeArea } from '../../../core/baccm-ontology.js';
import type { BABOKTask } from '../../../core/babok-task-contract.js';
import { BaseKnowledgeAreaAgent } from '../../knowledge-area-agent.js';

import { TraceRequirementsTask } from './tasks/trace-requirements.js';
import { MaintainRequirementsTask } from './tasks/maintain-requirements.js';
import { PrioritizeRequirementsTask } from './tasks/prioritize-requirements.js';
import { AssessChangesTask } from './tasks/assess-changes.js';
import { ApproveRequirementsTask } from './tasks/approve-requirements.js';

export class RequirementsLifecycleAgent extends BaseKnowledgeAreaAgent {
  readonly knowledgeArea: KnowledgeArea = 'RequirementsLifeCycleManagement';
  readonly chapterRef = '§5';
  readonly description =
    'Manages the lifecycle of requirements from creation through retirement — ' +
    'traceability, maintenance, prioritization, change assessment, approval.';

  readonly tasks: readonly BABOKTask[] = [
    TraceRequirementsTask,
    MaintainRequirementsTask,
    PrioritizeRequirementsTask,
    AssessChangesTask,
    ApproveRequirementsTask,
  ];
}

export const requirementsLifecycleAgent = new RequirementsLifecycleAgent();
