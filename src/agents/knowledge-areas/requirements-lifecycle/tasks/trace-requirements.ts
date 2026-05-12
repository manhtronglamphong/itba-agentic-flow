/**
 * @file RLCM 5.1 — Trace Requirements
 * @babok BABOK v3 §5.1
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const TraceRequirementsTask: BABOKTask = {
  taskRef: 'RLCM-5.1',
  knowledgeArea: 'RequirementsLifeCycleManagement',
  name: 'Trace Requirements',
  businessIntent:
    'Maintain bi-directional traceability — every Requirement traces upward to a ' +
    'BACCM Need / BusinessObjective / Goal, and downward to a Solution component + Test. ' +
    'Traceability is the foundation for impact analysis, scope verification, and post-' +
    'go-live solution evaluation.',
  baccmDimensionsServed: ['need', 'solution', 'value'],
  triggerConditions: [],
  preconditions: ['At least one requirement artifact exists'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'ProductBacklog', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'BACCMFrameSnapshot', source: 'External', required: true },
  ],
  outputs: [
    { artifact: 'TraceabilityMatrix', updatedBACCMDimensions: ['need', 'solution', 'value'] },
  ],
  applicableTechniques: ['backlog-management', 'item-tracking'],
  completionCriteria: [
    'Every Requirement has at least one upward trace (to Need/Objective/Goal)',
    'Every BACCM Need has at least one downward trace (to Requirement)',
    'Zero orphaned requirements detected',
  ],
  escalationConditions: ['Orphaned requirement count exceeds 5%'],
  iterationConditions: ['New BACCM dimension update invalidates a trace'],
  estimatedEffort: 'Small',
  tags: ['traceability', 'lifecycle'],
};
