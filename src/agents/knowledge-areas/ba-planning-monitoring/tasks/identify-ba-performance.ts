/**
 * @file BAPM 3.5 — Identify Business Analysis Performance Improvements
 * @babok BABOK v3 §3.5
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const IdentifyBAPerformanceTask: BABOKTask = {
  taskRef: 'BAPM-3.5',
  knowledgeArea: 'BusinessAnalysisPlanningAndMonitoring',
  name: 'Identify Business Analysis Performance Improvements',
  businessIntent:
    'Measure how well the BA work itself is performed (not the solution): time-to-MOM, ' +
    'gate cycle time, CR churn, requirement defect rate. Continuous BA improvement ' +
    'is a BABOK competency obligation, not an optional retrospective.',
  baccmDimensionsServed: ['change', 'value'],
  triggerConditions: [],
  preconditions: ['BAPM-3.1 Plan BA Approach completed'],
  inputs: [
    { artifact: 'ExecutionPlan', source: 'BusinessAnalysisPlanningAndMonitoring', required: true },
  ],
  outputs: [
    { artifact: 'KPIFramework', updatedBACCMDimensions: ['value'] },
    { artifact: 'ProcessImprovementPlan', updatedBACCMDimensions: ['change'] },
  ],
  applicableTechniques: ['metrics-and-kpis', 'lessons-learned', 'reviews'],
  completionCriteria: [
    'BA performance KPIs are defined with targets',
    'Lessons-learned cadence is scheduled (per phase or per gate)',
  ],
  escalationConditions: [
    'Sponsor refuses to track BA metrics — escalate per §3.5.3',
  ],
  iterationConditions: ['Quarterly retrospective triggers re-baselining'],
  estimatedEffort: 'Small',
  tags: ['performance', 'metrics', 'continuous-improvement'],
};
