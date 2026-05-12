/**
 * @file RLCM 5.2 — Maintain Requirements
 * @babok BABOK v3 §5.2
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const MaintainRequirementsTask: BABOKTask = {
  taskRef: 'RLCM-5.2',
  knowledgeArea: 'RequirementsLifeCycleManagement',
  name: 'Maintain Requirements',
  businessIntent:
    'Keep requirements current, consistent, and reusable across the engagement and ' +
    'future engagements. Stale requirements are worse than missing ones — they create ' +
    'false confidence.',
  baccmDimensionsServed: ['solution', 'need'],
  triggerConditions: [],
  preconditions: ['At least one requirement artifact exists'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'TraceabilityMatrix', source: 'RequirementsLifeCycleManagement', required: false },
  ],
  outputs: [
    { artifact: 'SRS', updatedBACCMDimensions: ['solution'] },
  ],
  applicableTechniques: ['item-tracking', 'reviews', 'document-analysis'],
  completionCriteria: [
    'Requirement statuses are current',
    'Superseded requirements are linked to their replacements',
  ],
  escalationConditions: ['Conflicting requirement updates from multiple sources'],
  iterationConditions: ['Phase transition triggers requirement re-baselining'],
  estimatedEffort: 'Small',
  tags: ['lifecycle', 'maintenance'],
};
