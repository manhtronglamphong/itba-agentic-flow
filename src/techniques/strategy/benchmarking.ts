/** @file Benchmarking — @babok BABOK v3 §10.3 */
import { buildTechnique } from '../_helpers.js';

export const Benchmarking = buildTechnique({
  techniqueId: 'benchmarking',
  name: 'Benchmarking',
  baBookRef: '§10.3',
  primaryBACCMDimension: 'context',
  secondaryBACCMDimensions: ['value', 'need'],
  applicableWhen: {
    baccmConditions: ['context.externalForces.length = 0'],
    uncertaintyRange: [2, 4],
    problemTypes: ['competitive-analysis', 'industry-comparison'],
    analyticalObjectives: ['establish-benchmark', 'identify-best-practice'],
    notApplicableWhen: ['No comparable peers'],
  },
  outputs: ['benchmark-report'],
  timeInvestment: 'High',
  stakeholderCollaborationRequired: false,
  preferredFacilitationMode: 'AsyncReview',
  tags: ['benchmark', 'competitive'],
});
