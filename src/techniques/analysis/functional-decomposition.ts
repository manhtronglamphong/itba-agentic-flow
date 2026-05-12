/** @file Functional Decomposition — @babok BABOK v3 §10.15 */
import { buildTechnique } from '../_helpers.js';

export const FunctionalDecomposition = buildTechnique({
  techniqueId: 'functional-decomposition',
  name: 'Functional Decomposition',
  baBookRef: '§10.15',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['change'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null', 'change.impactScope != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['breakdown-complexity', 'wbs', 'feature-hierarchy'],
    analyticalObjectives: ['decompose', 'hierarchy'],
    notApplicableWhen: [],
  },
  outputs: ['decomposition-tree', 'wbs'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['decomposition', 'structure'],
});
