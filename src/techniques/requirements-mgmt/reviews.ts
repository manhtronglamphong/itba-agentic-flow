/** @file Reviews — @babok BABOK v3 §10.26.1 */
import { buildTechnique } from '../_helpers.js';

export const Reviews = buildTechnique({
  techniqueId: 'reviews',
  name: 'Reviews',
  baBookRef: '§10.26.1',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['stakeholder'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 3],
    problemTypes: ['peer-review', 'sign-off', 'quality-gate'],
    analyticalObjectives: ['validate-artifact'],
    notApplicableWhen: [],
  },
  outputs: ['review-summary', 'sign-off-record'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['review', 'quality'],
});
