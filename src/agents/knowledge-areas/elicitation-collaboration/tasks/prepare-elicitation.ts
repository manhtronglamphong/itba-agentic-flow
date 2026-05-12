/**
 * @file E&C 4.1 — Prepare for Elicitation
 * @babok BABOK v3 §4.1
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const PrepareElicitationTask: BABOKTask = {
  taskRef: 'EC-4.1',
  knowledgeArea: 'ElicitationAndCollaboration',
  name: 'Prepare for Elicitation',
  businessIntent:
    'Choose elicitation techniques per stakeholder, prepare materials (questions, ' +
    'scenarios, prototypes), confirm logistics. Poor preparation = stakeholders feel ' +
    'their time was wasted = next sessions get harder. The BA earns the right to a ' +
    'second meeting in the first one.',
  baccmDimensionsServed: ['stakeholder', 'need'],
  triggerConditions: [
    'need.isNeedValidated = false',
    'stakeholder.missingStakeholders.length > 0',
  ],
  preconditions: ['BAPM-3.2 Plan Stakeholder Engagement completed'],
  inputs: [
    { artifact: 'StakeholderMap', source: 'BusinessAnalysisPlanningAndMonitoring', required: true },
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    {
      artifact: 'ElicitationPlan',
      updatedBACCMDimensions: ['stakeholder', 'need'],
    },
  ],
  applicableTechniques: [
    'brainstorming',
    'collaborative-games',
    'document-analysis',
    'focus-groups',
    'interviews',
    'observation',
    'prototyping',
    'requirements-workshops',
    'survey-questionnaire',
    'mind-mapping',
  ],
  completionCriteria: [
    'Elicitation technique selected per stakeholder',
    'Materials prepared and pre-shared',
    'Scheduling confirmed',
  ],
  escalationConditions: [
    'Stakeholder cannot commit time within elicitation window',
  ],
  iterationConditions: [
    'New stakeholder identified after preparation — replan',
  ],
  estimatedEffort: 'Small',
  tags: ['elicitation', 'preparation'],
};
