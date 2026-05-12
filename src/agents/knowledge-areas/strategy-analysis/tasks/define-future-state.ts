/**
 * @file SA 6.2 — Define Future State
 * @babok BABOK v3 §6.2
 *
 * Only run after SA-6.1 has validated the current state.
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const DefineFutureStateTask: BABOKTask = {
  taskRef: 'SA-6.2',
  knowledgeArea: 'StrategyAnalysis',
  name: 'Define Future State',
  businessIntent:
    'Describe what the enterprise needs to look like AFTER the change. Includes future ' +
    'capabilities, value targets, organizational adjustments. The future state must be ' +
    'reachable from the current state — gap analysis (SA-6.4) verifies feasibility.',
  baccmDimensionsServed: ['change', 'solution', 'value'],
  triggerConditions: ['need.isNeedValidated = true'],
  preconditions: [
    'SA-6.1 Analyze Current State completed',
    'need.rootNeed is non-null',
  ],
  inputs: [
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: true },
    { artifact: 'CapabilityGapAnalysis', source: 'StrategyAnalysis', required: true },
  ],
  outputs: [
    { artifact: 'FutureStateModel', updatedBACCMDimensions: ['change', 'solution', 'value'] },
    { artifact: 'KPIFramework', updatedBACCMDimensions: ['value'] },
  ],
  applicableTechniques: [
    'business-capability-analysis',
    'business-model-canvas',
    'swot-analysis',
    'benchmarking',
    'organizational-modelling',
    'metrics-and-kpis',
  ],
  completionCriteria: [
    'FutureStateModel artifact is Draft or higher',
    'value.measurableKPIs.length >= 1 with baseline + target + measurement',
  ],
  escalationConditions: ['Future state requires capability the org cannot acquire'],
  iterationConditions: ['Gap analysis (SA-6.4) reveals future state is infeasible'],
  estimatedEffort: 'Medium',
  tags: ['strategy', 'future-state', 'kpis'],
};
