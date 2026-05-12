/**
 * @file SE 8.1 — Measure Solution Performance
 * @babok BABOK v3 §8.1
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const MeasureSolutionPerformanceTask: BABOKTask = {
  taskRef: 'SE-8.1',
  knowledgeArea: 'SolutionEvaluation',
  name: 'Measure Solution Performance',
  businessIntent:
    'Once the solution is live, measure actual performance against the KPI baseline ' +
    'and targets defined during SA/RADD. Without measurement, value claims remain ' +
    'unverified — and BA loses credibility for the next engagement.',
  baccmDimensionsServed: ['value'],
  triggerConditions: ['value.measurableKPIs.length > 0'],
  preconditions: ['Solution is in production (or pilot)'],
  inputs: [
    { artifact: 'KPIFramework', source: 'StrategyAnalysis', required: true },
    { artifact: 'HandoffPackage', source: 'ElicitationAndCollaboration', required: false },
  ],
  outputs: [
    { artifact: 'KPIFramework', updatedBACCMDimensions: ['value'] },
  ],
  applicableTechniques: ['metrics-and-kpis', 'observation', 'survey-questionnaire'],
  completionCriteria: [
    'Each KPI has an actual value with measurement date',
    'Variance vs target is computed',
  ],
  escalationConditions: ['KPI source data unavailable'],
  iterationConditions: ['Measurement window completes — re-measure for next period'],
  estimatedEffort: 'Small',
  tags: ['evaluation', 'kpi', 'measurement'],
};
