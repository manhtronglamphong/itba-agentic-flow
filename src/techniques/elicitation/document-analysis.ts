/** @file Document Analysis — @babok BABOK v3 §10.12 */
import { buildTechnique } from '../_helpers.js';

export const DocumentAnalysis = buildTechnique({
  techniqueId: 'document-analysis',
  name: 'Document Analysis',
  baBookRef: '§10.12',
  primaryBACCMDimension: 'context',
  secondaryBACCMDimensions: ['need', 'solution'],
  applicableWhen: {
    baccmConditions: [
      'context.clarity != Clear',
      'solution.isCurrentSolutionAssessed = false',
    ],
    uncertaintyRange: [2, 4],
    problemTypes: ['as-is-analysis', 'legacy-documentation', 'compliance-mapping'],
    analyticalObjectives: ['extract-existing-knowledge', 'establish-baseline'],
    notApplicableWhen: ['No documentation available'],
  },
  outputs: ['document-extract', 'reference-list'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: false,
  preferredFacilitationMode: 'AsyncReview',
  tags: ['research', 'as-is'],
});
