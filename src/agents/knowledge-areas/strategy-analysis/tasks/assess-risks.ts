/**
 * @file SA 6.3 — Assess Risks
 * @babok BABOK v3 §6.3
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const AssessRisksTask: BABOKTask = {
  taskRef: 'SA-6.3',
  knowledgeArea: 'StrategyAnalysis',
  name: 'Assess Risks',
  businessIntent:
    'Identify what could prevent value delivery — regulatory, technical, organizational, ' +
    'market, stakeholder. Each risk gets probability × impact rating + mitigation. ' +
    'Risk register is consumed by Solution Proposer (SA-6.5) and by Change Request ' +
    'assessor (RLCM-5.4).',
  baccmDimensionsServed: ['change', 'value'],
  triggerConditions: [],
  preconditions: ['SA-6.1 Analyze Current State completed'],
  inputs: [
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: true },
    { artifact: 'FutureStateModel', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    { artifact: 'RiskMatrix', updatedBACCMDimensions: ['change', 'value'] },
  ],
  applicableTechniques: [
    'risk-analysis-assessment',
    'swot-analysis',
    'force-field-analysis',
    'decision-analysis',
  ],
  completionCriteria: [
    'RiskMatrix populated with at least 3 distinct risks',
    'Each risk has probability + impact + mitigation owner',
    'Top risks linked to KPIs in KPIFramework',
  ],
  escalationConditions: [
    'High-impact risk has no mitigation owner',
  ],
  iterationConditions: ['New risk surfaces during requirements analysis'],
  estimatedEffort: 'Small',
  tags: ['risk', 'mitigation'],
};
