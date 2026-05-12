/**
 * @file SE 8.3 — Assess Solution Limitations
 * @babok BABOK v3 §8.3
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const AssessSolutionLimitationsTask: BABOKTask = {
  taskRef: 'SE-8.3',
  knowledgeArea: 'SolutionEvaluation',
  name: 'Assess Solution Limitations',
  businessIntent:
    'Identify what about the SOLUTION itself constrains value delivery — feature gaps, ' +
    'performance ceilings, integration limits, UX friction. Solution limitations are ' +
    'distinct from enterprise limitations (next task).',
  baccmDimensionsServed: ['solution', 'value'],
  triggerConditions: [],
  preconditions: ['SE-8.2 Analyze Performance Measures completed'],
  inputs: [
    { artifact: 'KPIFramework', source: 'SolutionEvaluation', required: true },
  ],
  outputs: [
    { artifact: 'ConstraintRegistry', updatedBACCMDimensions: ['solution', 'context'] },
  ],
  applicableTechniques: [
    'root-cause-analysis',
    'observation',
    'lessons-learned',
    'document-analysis',
  ],
  completionCriteria: [
    'Solution-side limitations listed with severity and impact',
  ],
  escalationConditions: ['Critical limitation requires architectural change'],
  iterationConditions: ['Next measurement cycle confirms new limitation'],
  estimatedEffort: 'Small',
  tags: ['evaluation', 'limitations', 'solution'],
};
