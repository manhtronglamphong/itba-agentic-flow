/**
 * @file SE 8.5 — Recommend Actions to Increase Solution Value
 * @babok BABOK v3 §8.5
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const RecommendActionsTask: BABOKTask = {
  taskRef: 'SE-8.5',
  knowledgeArea: 'SolutionEvaluation',
  name: 'Recommend Actions to Increase Solution Value',
  businessIntent:
    'Translate performance analysis + limitations into concrete actions: enhance the ' +
    'solution, replace it, retire it, or improve the surrounding enterprise. The ' +
    'recommendation packet feeds the next engagement\'s BACCM Frame Constructor.',
  baccmDimensionsServed: ['change', 'solution', 'value'],
  triggerConditions: [],
  preconditions: ['SE-8.3 + SE-8.4 completed'],
  inputs: [
    { artifact: 'ConstraintRegistry', source: 'SolutionEvaluation', required: true },
    { artifact: 'KPIFramework', source: 'SolutionEvaluation', required: true },
  ],
  outputs: [
    {
      artifact: 'ProcessImprovementPlan',
      updatedBACCMDimensions: ['change', 'solution'],
    },
    { artifact: 'BusinessCase', updatedBACCMDimensions: ['need', 'value', 'change'] },
  ],
  applicableTechniques: [
    'business-cases',
    'decision-analysis',
    'lessons-learned',
    'force-field-analysis',
    'prioritization',
  ],
  completionCriteria: [
    'At least one recommendation per critical limitation',
    'Each recommendation classified: Enhance / Replace / Retire / Improve Context',
    'Cost/benefit estimate per recommendation',
  ],
  escalationConditions: ['Recommendation requires major capital investment'],
  iterationConditions: ['New KPI data warrants re-recommendation'],
  estimatedEffort: 'Medium',
  tags: ['evaluation', 'recommendations', 'continuous-improvement'],
};
