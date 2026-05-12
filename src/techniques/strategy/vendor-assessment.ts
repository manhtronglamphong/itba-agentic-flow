/** @file Vendor Assessment — @babok BABOK v3 §10.36 */
import { buildTechnique } from '../_helpers.js';

export const VendorAssessment = buildTechnique({
  techniqueId: 'vendor-assessment',
  name: 'Vendor Assessment',
  baBookRef: '§10.36',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context', 'value'],
  applicableWhen: {
    baccmConditions: ['solution.alternatives.length > 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['build-vs-buy', 'vendor-selection'],
    analyticalObjectives: ['evaluate-vendors', 'reduce-supplier-risk'],
    notApplicableWhen: ['No external vendor options'],
  },
  outputs: ['vendor-scorecard', 'recommendation-report'],
  timeInvestment: 'High',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'AsyncReview',
  tags: ['vendor', 'procurement'],
});
