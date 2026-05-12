/** @file Risk Analysis and Management — @babok BABOK v3 §10.27.1 */
import { buildTechnique } from '../_helpers.js';

export const RiskAnalysisAssessment = buildTechnique({
  techniqueId: 'risk-analysis-assessment',
  name: 'Risk Analysis and Management',
  baBookRef: '§10.27.1',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['change'],
  applicableWhen: {
    baccmConditions: ['value.valueRisks.length = 0'],
    uncertaintyRange: [2, 5],
    problemTypes: ['risk-discovery', 'mitigation-planning'],
    analyticalObjectives: ['identify-risks', 'quantify-impact'],
    notApplicableWhen: [],
  },
  outputs: ['risk-register', 'risk-matrix'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['risk', 'mitigation'],
});
