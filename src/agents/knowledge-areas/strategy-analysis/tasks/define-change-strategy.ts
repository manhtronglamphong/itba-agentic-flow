/**
 * @file SA 6.4 — Define Change Strategy
 * @babok BABOK v3 §6.4
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const DefineChangeStrategyTask: BABOKTask = {
  taskRef: 'SA-6.4',
  knowledgeArea: 'StrategyAnalysis',
  name: 'Define Change Strategy',
  businessIntent:
    'Decide HOW to transition from current state to future state — phased rollout, ' +
    'big-bang, parallel run, MVP iterations. The strategy must fit risk appetite, ' +
    'organizational capacity, and the delivery model.',
  baccmDimensionsServed: ['change'],
  triggerConditions: ['change.impactScope = null'],
  preconditions: [
    'SA-6.1 + SA-6.2 + SA-6.3 completed',
  ],
  inputs: [
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: true },
    { artifact: 'FutureStateModel', source: 'StrategyAnalysis', required: true },
    { artifact: 'RiskMatrix', source: 'StrategyAnalysis', required: true },
    { artifact: 'CapabilityGapAnalysis', source: 'StrategyAnalysis', required: true },
  ],
  outputs: [
    { artifact: 'ChangePlan', updatedBACCMDimensions: ['change', 'stakeholder'] },
    { artifact: 'BusinessCase', updatedBACCMDimensions: ['need', 'value', 'change'] },
  ],
  applicableTechniques: [
    'business-cases',
    'financial-analysis',
    'decision-analysis',
    'force-field-analysis',
    'estimation',
    'vendor-assessment',
  ],
  completionCriteria: [
    'ChangePlan artifact has phasing, dependencies, and risk-adjusted timeline',
    'BusinessCase artifact has cost/benefit and break-even',
    'change.impactScope is non-null',
  ],
  escalationConditions: [
    'Cost exceeds organizational threshold',
    'Strategy requires capability the org lacks',
  ],
  iterationConditions: ['Risk reassessment changes strategy'],
  estimatedEffort: 'Medium',
  tags: ['strategy', 'change-management', 'business-case'],
};
