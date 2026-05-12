/**
 * @file RADD 7.5 — Define Design Options
 * @babok BABOK v3 §7.5
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const DefineDesignOptionsTask: BABOKTask = {
  taskRef: 'RADD-7.5',
  knowledgeArea: 'RequirementsAnalysisAndDesignDefinition',
  name: 'Define Design Options',
  businessIntent:
    'Generate 2-4 viable design alternatives that satisfy the requirements. Evaluate each ' +
    'against cost, risk, time-to-value, fit with constraints. The output drives the ' +
    'solution recommendation decision (often a human-approval gate).',
  baccmDimensionsServed: ['solution', 'value'],
  triggerConditions: [],
  preconditions: [
    'RADD-7.1 + 7.2 + 7.3 completed',
    'SA-6.4 Change Strategy completed',
  ],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: true },
    { artifact: 'BusinessCase', source: 'StrategyAnalysis', required: true },
    { artifact: 'RiskMatrix', source: 'StrategyAnalysis', required: true },
  ],
  outputs: [
    { artifact: 'BusinessCase', updatedBACCMDimensions: ['need', 'value', 'change'] },
  ],
  applicableTechniques: [
    'decision-analysis',
    'business-cases',
    'financial-analysis',
    'vendor-assessment',
    'estimation',
    'decision-modeling',
  ],
  completionCriteria: [
    '2 to 4 design options documented with full cost/risk/value comparison',
    'Recommendation explicit with rationale',
  ],
  escalationConditions: ['No option meets minimum constraints'],
  iterationConditions: ['New constraints surface — re-evaluate options'],
  estimatedEffort: 'Medium',
  tags: ['design', 'options', 'decision'],
};
