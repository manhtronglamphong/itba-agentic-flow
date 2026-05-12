/** @file Workshops — @babok BABOK v3 §10.37 */
import { buildTechnique } from '../_helpers.js';

export const Workshops = buildTechnique({
  techniqueId: 'workshops',
  name: 'Workshops',
  baBookRef: '§10.37',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['need', 'solution'],
  applicableWhen: {
    baccmConditions: ['stakeholder.identified.length >= 3'],
    uncertaintyRange: [2, 5],
    problemTypes: ['multi-stakeholder-alignment', 'rapid-convergence'],
    analyticalObjectives: ['build-shared-understanding'],
    notApplicableWhen: [],
  },
  outputs: ['workshop-output-package'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['workshop', 'facilitation'],
});
