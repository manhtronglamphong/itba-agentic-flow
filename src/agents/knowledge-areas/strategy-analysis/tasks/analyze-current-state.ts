/**
 * @file SA 6.1 — Analyze Current State
 * @babok BABOK v3 §6.1
 *
 * NEVER SKIP THIS TASK. Before defining where to go, understand where we are.
 * This task is the primary entry-point for any new_initiative or performance_optimization.
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const AnalyzeCurrentStateTask: BABOKTask = {
  taskRef: 'SA-6.1',
  knowledgeArea: 'StrategyAnalysis',
  name: 'Analyze Current State',
  businessIntent:
    'Understand the current state of the enterprise, the problem or opportunity ' +
    'driving change, and the organizational context that shapes what solutions are ' +
    'feasible. This task prevents premature solutioning by grounding all future ' +
    'analysis in reality. Without it, every requirement is built on hypothesis.',
  baccmDimensionsServed: ['change', 'need', 'context'],
  triggerConditions: [
    'need.isNeedValidated = false',
    'context.clarity != Clear',
    'solution.isCurrentSolutionAssessed = false',
    'change.type = null',
  ],
  preconditions: [
    'BACCMFrame exists with at least Partial clarity on Need',
    'At least one stakeholder identified',
    'BAPM-3.1 Plan BA Approach completed',
  ],
  inputs: [
    { artifact: 'ElicitationNotes', source: 'ElicitationAndCollaboration', required: false },
    { artifact: 'StakeholderMap', source: 'BusinessAnalysisPlanningAndMonitoring', required: true },
    { artifact: 'GlossaryEntry', source: 'BusinessAnalysisPlanningAndMonitoring', required: false },
  ],
  outputs: [
    { artifact: 'CurrentStateAssessment', updatedBACCMDimensions: ['change', 'need', 'context'] },
    { artifact: 'CapabilityGapAnalysis', updatedBACCMDimensions: ['need', 'value'] },
    { artifact: 'StakeholderMap', updatedBACCMDimensions: ['stakeholder'] },
  ],
  applicableTechniques: [
    'business-capability-analysis',
    'root-cause-analysis',
    'swot-analysis',
    'process-analysis',
    'interviews',
    'document-analysis',
    'benchmarking',
    'mind-mapping',
    'business-model-canvas',
  ],
  completionCriteria: [
    'need.rootNeed is defined and validated with at least 2 stakeholders',
    'context.clarity upgraded to at least Partial',
    'change.type is defined',
    'CapabilityGapAnalysis artifact status = Draft or higher',
    'BACCMFrame.need.isNeedValidated = true',
  ],
  escalationConditions: [
    'Stakeholder conflict on current state understanding',
    'Missing access to critical documentation or systems',
    'Regulatory constraints discovered that block current state access',
  ],
  iterationConditions: [
    'New stakeholder engagement reveals different current state view',
    'Future State definition reveals current state was incomplete',
  ],
  estimatedEffort: 'Medium',
  tags: ['strategy', 'current-state', 'baccm-foundation'],
};
