/** @file Prototyping — @babok BABOK v3 §10.25 */
import { buildTechnique } from '../_helpers.js';

export const Prototyping = buildTechnique({
  techniqueId: 'prototyping',
  name: 'Prototyping',
  baBookRef: '§10.25',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['need', 'value'],
  applicableWhen: {
    baccmConditions: ['need.isNeedValidated = true', 'solution.alternatives.length > 0'],
    uncertaintyRange: [2, 4],
    problemTypes: ['ux-validation', 'concept-test', 'feasibility-check'],
    analyticalObjectives: ['fast-feedback', 'reduce-implementation-risk'],
    notApplicableWhen: ['need.isNeedValidated = false'],
  },
  outputs: ['prototype', 'feedback-summary'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['ux', 'validation', 'rapid-iteration'],
});
