/**
 * @file RLCM 5.4 — Assess Requirements Changes
 * @babok BABOK v3 §5.4
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const AssessChangesTask: BABOKTask = {
  taskRef: 'RLCM-5.4',
  knowledgeArea: 'RequirementsLifeCycleManagement',
  name: 'Assess Requirements Changes',
  businessIntent:
    'For every Change Request, evaluate impact on scope, schedule, cost, risk, and ' +
    'on already-baselined BACCM dimensions. Output: APPROVE / CONDITIONAL / DEFER / ' +
    'REJECT with full reasoning. The CR process is the only path that may mutate a ' +
    'locked phase baseline.',
  baccmDimensionsServed: ['change', 'solution', 'value'],
  triggerConditions: [],
  preconditions: ['A change request has been raised'],
  inputs: [
    { artifact: 'BACCMFrameSnapshot', source: 'External', required: true },
    { artifact: 'TraceabilityMatrix', source: 'RequirementsLifeCycleManagement', required: true },
  ],
  outputs: [
    { artifact: 'ChangePlan', updatedBACCMDimensions: ['change'] },
    { artifact: 'RiskMatrix', updatedBACCMDimensions: ['change', 'value'] },
  ],
  applicableTechniques: [
    'decision-analysis',
    'risk-analysis-assessment',
    'estimation',
    'force-field-analysis',
  ],
  completionCriteria: [
    'CR decision is documented (Approve / Conditional / Defer / Reject)',
    'Impacted requirements re-traced',
    'Sponsor signs the CR decision',
  ],
  escalationConditions: ['CR exceeds delegated approval authority'],
  iterationConditions: ['CR approval triggers requirement re-prioritization'],
  estimatedEffort: 'Small',
  tags: ['change-request', 'impact-analysis'],
};
