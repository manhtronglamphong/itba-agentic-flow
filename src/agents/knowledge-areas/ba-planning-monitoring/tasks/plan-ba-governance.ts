/**
 * @file BAPM 3.3 — Plan Business Analysis Governance
 * @babok BABOK v3 §3.3
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const PlanBAGovernanceTask: BABOKTask = {
  taskRef: 'BAPM-3.3',
  knowledgeArea: 'BusinessAnalysisPlanningAndMonitoring',
  name: 'Plan Business Analysis Governance',
  businessIntent:
    'Establish how decisions are made and approved during the engagement: which ' +
    'roles are Responsible/Accountable/Consulted/Informed for each decision class; ' +
    'how requirements changes are assessed; what triggers escalation. Governance ' +
    'gaps are the #1 cause of post-go-live disputes about scope.',
  baccmDimensionsServed: ['stakeholder', 'change'],
  triggerConditions: [],
  preconditions: ['BAPM-3.2 Plan Stakeholder Engagement completed'],
  inputs: [
    { artifact: 'StakeholderMap', source: 'BusinessAnalysisPlanningAndMonitoring', required: true },
  ],
  outputs: [
    { artifact: 'RACIMatrix', updatedBACCMDimensions: ['stakeholder'] },
    { artifact: 'ChangePlan', updatedBACCMDimensions: ['change', 'stakeholder'] },
  ],
  applicableTechniques: [
    'roles-and-permissions',
    'decision-analysis',
    'reviews',
  ],
  completionCriteria: [
    'RACIMatrix covers all critical decisions in the execution plan',
    'Change Request escalation matrix is defined per SLA',
    'Each gate has a named decision owner',
  ],
  escalationConditions: [
    'Sponsor delegates RACI to BA — escalate per BABOK §3.3.4',
  ],
  iterationConditions: [
    'Organizational restructuring changes role definitions',
  ],
  estimatedEffort: 'Small',
  tags: ['governance', 'raci'],
};
