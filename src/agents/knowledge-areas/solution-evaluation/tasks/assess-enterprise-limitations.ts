/**
 * @file SE 8.4 — Assess Enterprise Limitations
 * @babok BABOK v3 §8.4
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const AssessEnterpriseLimitationsTask: BABOKTask = {
  taskRef: 'SE-8.4',
  knowledgeArea: 'SolutionEvaluation',
  name: 'Assess Enterprise Limitations',
  businessIntent:
    'Identify ORGANIZATIONAL constraints that limit value delivery — culture, skills, ' +
    'adjacent processes, governance, policy. These are environment-side limitations, ' +
    'distinct from solution-side limitations (previous task).',
  baccmDimensionsServed: ['context', 'value'],
  triggerConditions: [],
  preconditions: ['SE-8.2 Analyze Performance Measures completed'],
  inputs: [
    { artifact: 'KPIFramework', source: 'SolutionEvaluation', required: true },
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    { artifact: 'ConstraintRegistry', updatedBACCMDimensions: ['context'] },
  ],
  applicableTechniques: [
    'organizational-modelling',
    'business-capability-analysis',
    'swot-analysis',
    'root-cause-analysis',
    'lessons-learned',
  ],
  completionCriteria: [
    'Enterprise-side limitations listed with owner and improvement candidacy',
  ],
  escalationConditions: [
    'Limitation is structural — requires executive change',
  ],
  iterationConditions: ['Organizational change creates new limitations'],
  estimatedEffort: 'Small',
  tags: ['evaluation', 'limitations', 'enterprise'],
};
