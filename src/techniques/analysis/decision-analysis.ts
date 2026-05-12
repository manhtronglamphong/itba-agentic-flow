/** @file Decision Analysis — @babok BABOK v3 §10.12.1 */
import { buildTechnique } from '../_helpers.js';

export const DecisionAnalysis = buildTechnique({
  techniqueId: 'decision-analysis',
  name: 'Decision Analysis',
  baBookRef: '§10.12.1',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['value', 'change'],
  applicableWhen: {
    baccmConditions: ['solution.alternatives.length > 1'],
    uncertaintyRange: [1, 3],
    problemTypes: ['option-evaluation', 'investment-choice'],
    analyticalObjectives: ['structured-decision'],
    notApplicableWhen: ['solution.alternatives.length <= 1'],
  },
  outputs: ['decision-matrix', 'recommendation-report'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['decision', 'evaluation'],
});
