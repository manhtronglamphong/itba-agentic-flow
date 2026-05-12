/** @file Item Tracking — @babok BABOK v3 §10.16.1 */
import { buildTechnique } from '../_helpers.js';

export const ItemTracking = buildTechnique({
  techniqueId: 'item-tracking',
  name: 'Item Tracking',
  baBookRef: '§10.16.1',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['change'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 3],
    problemTypes: ['issue-management', 'cr-tracking'],
    analyticalObjectives: ['maintain-list-of-actionables'],
    notApplicableWhen: [],
  },
  outputs: ['item-tracker-log'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: false,
  preferredFacilitationMode: 'AsyncReview',
  tags: ['tracking', 'cr'],
});
