/** @file Business Rules Analysis — @babok BABOK v3 §10.6 */
import { buildTechnique } from '../_helpers.js';

export const BusinessRulesAnalysis = buildTechnique({
  techniqueId: 'business-rules-analysis',
  name: 'Business Rules Analysis',
  baBookRef: '§10.6',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.constraints.length = 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['policy-codification', 'compliance-mapping', 'decision-logic'],
    analyticalObjectives: ['surface-implicit-rules', 'separate-rules-from-process'],
    notApplicableWhen: ['No business rules at stake'],
  },
  outputs: ['business-rules-catalog'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['rules', 'compliance'],
});
