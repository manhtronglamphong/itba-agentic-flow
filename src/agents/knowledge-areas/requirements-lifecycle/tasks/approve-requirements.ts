/**
 * @file RLCM 5.5 — Approve Requirements
 * @babok BABOK v3 §5.5
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const ApproveRequirementsTask: BABOKTask = {
  taskRef: 'RLCM-5.5',
  knowledgeArea: 'RequirementsLifeCycleManagement',
  name: 'Approve Requirements',
  businessIntent:
    'Obtain formal sign-off from decision authority. Approval locks the requirement ' +
    'as baseline — subsequent changes must go through RLCM-5.4 Assess Requirements ' +
    'Changes.',
  baccmDimensionsServed: ['solution', 'stakeholder'],
  triggerConditions: [],
  preconditions: [
    'Requirement passes RADD-7.2 verification AND RADD-7.3 validation',
  ],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: true },
    { artifact: 'BDDScenarios', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
  ],
  outputs: [
    {
      artifact: 'MeetingMinutes',
      updatedBACCMDimensions: ['solution', 'stakeholder'],
      description: 'Sign-off MOM — locks requirement baseline.',
    },
  ],
  applicableTechniques: ['reviews', 'workshops'],
  completionCriteria: [
    'Sign-off received from decision authority',
    'Approved requirement status updated in tracker',
  ],
  escalationConditions: ['Decision authority unavailable beyond SLA'],
  iterationConditions: [
    'Approval conditional — return to RADD with conditions',
  ],
  estimatedEffort: 'Small',
  tags: ['approval', 'baseline'],
};
