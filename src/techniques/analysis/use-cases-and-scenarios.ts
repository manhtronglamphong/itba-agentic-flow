/** @file Use Cases and Scenarios — @babok BABOK v3 §10.35 */
import { buildTechnique } from '../_helpers.js';

export const UseCasesAndScenarios = buildTechnique({
  techniqueId: 'use-cases-and-scenarios',
  name: 'Use Cases and Scenarios',
  baBookRef: '§10.35',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['stakeholder', 'value'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null', 'stakeholder.identified.length > 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['behavior-specification', 'feature-design'],
    analyticalObjectives: ['describe-actor-interactions'],
    notApplicableWhen: [],
  },
  outputs: ['use-case-document', 'scenario-set'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['use-case', 'scenarios'],
});
