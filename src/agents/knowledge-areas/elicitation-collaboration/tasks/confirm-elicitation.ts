/**
 * @file E&C 4.3 — Confirm Elicitation Results
 * @babok BABOK v3 §4.3
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const ConfirmElicitationTask: BABOKTask = {
  taskRef: 'EC-4.3',
  knowledgeArea: 'ElicitationAndCollaboration',
  name: 'Confirm Elicitation Results',
  businessIntent:
    'Validate elicited information with stakeholders — read back, surface ambiguities, ' +
    'capture sign-off. The minutes-of-meeting becomes the baseline for Phase 1 closure ' +
    '(gate_3 in legacy model). Without confirmation, every downstream artifact rests on ' +
    'unverified BA interpretation.',
  baccmDimensionsServed: ['need', 'stakeholder'],
  triggerConditions: ['need.isNeedValidated = false'],
  preconditions: ['EC-4.2 Conduct Elicitation completed'],
  inputs: [
    { artifact: 'ElicitationNotes', source: 'ElicitationAndCollaboration', required: true },
  ],
  outputs: [
    {
      artifact: 'MeetingMinutes',
      updatedBACCMDimensions: ['need', 'stakeholder', 'change'],
      description: 'Formal MOM with sign-off section — locks phase_1 baseline.',
    },
    {
      artifact: 'ClarificationLog',
      updatedBACCMDimensions: ['need', 'context'],
    },
  ],
  applicableTechniques: ['reviews', 'workshops', 'interviews'],
  completionCriteria: [
    'MOM signed by decision authority',
    'need.isNeedValidated = true',
    'All Blocking clarifications resolved',
  ],
  escalationConditions: [
    'Stakeholder revises position after sign-off — invoke Change Request flow',
  ],
  iterationConditions: ['Confirmation surfaces a new contradiction'],
  estimatedEffort: 'Small',
  tags: ['confirmation', 'mom', 'sign-off'],
};
