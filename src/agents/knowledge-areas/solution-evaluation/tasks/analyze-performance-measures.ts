/**
 * @file SE 8.2 — Analyze Performance Measures
 * @babok BABOK v3 §8.2
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const AnalyzePerformanceMeasuresTask: BABOKTask = {
  taskRef: 'SE-8.2',
  knowledgeArea: 'SolutionEvaluation',
  name: 'Analyze Performance Measures',
  businessIntent:
    'Investigate WHY measured performance differs from target — root cause analysis ' +
    'on performance gaps. Distinguishes "solution underperforms" from "target was ' +
    'unrealistic" from "context changed."',
  baccmDimensionsServed: ['value', 'solution'],
  triggerConditions: [],
  preconditions: ['SE-8.1 Measure Solution Performance produced data'],
  inputs: [
    { artifact: 'KPIFramework', source: 'SolutionEvaluation', required: true },
  ],
  outputs: [
    { artifact: 'KPIFramework', updatedBACCMDimensions: ['value', 'solution'] },
  ],
  applicableTechniques: [
    'root-cause-analysis',
    'metrics-and-kpis',
    'lessons-learned',
    'data-mining',
  ],
  completionCriteria: [
    'Each underperforming KPI has root cause statement',
    'Recommendations (next task) are grounded in root causes',
  ],
  escalationConditions: ['Insufficient data to determine root cause'],
  iterationConditions: ['New performance data warrants re-analysis'],
  estimatedEffort: 'Small',
  tags: ['evaluation', 'analysis', 'root-cause'],
};
