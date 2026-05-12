/**
 * @file BAPM 3.2 — Plan Stakeholder Engagement
 * @babok BABOK v3 §3.2
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const PlanStakeholderEngagementTask: BABOKTask = {
  taskRef: 'BAPM-3.2',
  knowledgeArea: 'BusinessAnalysisPlanningAndMonitoring',
  name: 'Plan Stakeholder Engagement',
  businessIntent:
    'Identify all stakeholders with a relationship to the change/need/solution; ' +
    'classify their influence, interest, and attitude; choose engagement cadence ' +
    'per group. Missing stakeholders = missing needs = incomplete requirements ' +
    'later. Power/Interest grid + RACI become the canonical reference for every ' +
    'subsequent elicitation and governance decision.',
  baccmDimensionsServed: ['stakeholder'],
  triggerConditions: [
    'stakeholder.identified.length = 0',
    'stakeholder.missingStakeholders.length > 0',
  ],
  preconditions: [
    'BACCMFrame.stakeholder.clarity != Clear OR new stakeholders surfaced via elicitation',
  ],
  inputs: [
    { artifact: 'BACCMFrameSnapshot', source: 'External', required: true },
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    {
      artifact: 'StakeholderMap',
      updatedBACCMDimensions: ['stakeholder'],
    },
    {
      artifact: 'PowerInterestGrid',
      updatedBACCMDimensions: ['stakeholder'],
    },
  ],
  applicableTechniques: [
    'stakeholder-list-map-personas',
    'organizational-modelling',
    'interviews',
    'observation',
  ],
  completionCriteria: [
    'stakeholder.identified.length >= 3 (beneficiary + adopter + regulator/sponsor)',
    'stakeholder.decisionAuthority is non-null',
    'PowerInterestGrid artifact is Draft or higher',
  ],
  escalationConditions: [
    'Sponsor cannot identify decision authority',
    'Two stakeholders claim authority for the same decision',
  ],
  iterationConditions: [
    'New stakeholder surfaces during E&C — re-classify all',
  ],
  estimatedEffort: 'Small',
  tags: ['stakeholder', 'governance'],
};
