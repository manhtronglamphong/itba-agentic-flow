/**
 * @file RLCM 5.3 — Prioritize Requirements
 * @babok BABOK v3 §5.3
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const PrioritizeRequirementsTask: BABOKTask = {
  taskRef: 'RLCM-5.3',
  knowledgeArea: 'RequirementsLifeCycleManagement',
  name: 'Prioritize Requirements',
  businessIntent:
    'Rank requirements by value, urgency, risk, and dependency. Without explicit ' +
    'prioritization, every requirement implicitly becomes "must-have" and scope ' +
    'control fails. MoSCoW, value vs effort, and INVEST checks apply here.',
  baccmDimensionsServed: ['value', 'solution'],
  triggerConditions: [],
  preconditions: ['SRS or ProductBacklog exists'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'ProductBacklog', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'KPIFramework', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    { artifact: 'ProductBacklog', updatedBACCMDimensions: ['value', 'solution'] },
  ],
  applicableTechniques: ['prioritization', 'decision-analysis', 'business-cases'],
  completionCriteria: [
    'Every requirement has explicit priority',
    'Top-quartile priority is approved by sponsor',
  ],
  escalationConditions: ['Sponsor cannot make priority trade-offs'],
  iterationConditions: ['New high-value requirement enters backlog'],
  estimatedEffort: 'Small',
  tags: ['prioritization', 'moscow', 'value'],
};
