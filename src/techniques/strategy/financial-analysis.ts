/** @file Financial Analysis — @babok BABOK v3 §10.14.1 */
import { buildTechnique } from '../_helpers.js';

export const FinancialAnalysis = buildTechnique({
  techniqueId: 'financial-analysis',
  name: 'Financial Analysis',
  baBookRef: '§10.14.1',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['change'],
  applicableWhen: {
    baccmConditions: ['value.valueType = Financial', 'change.impactScope != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['cost-benefit', 'npv', 'roi', 'sensitivity-analysis'],
    analyticalObjectives: ['quantify-financial-impact'],
    notApplicableWhen: ['value.valueType != Financial AND value.valueType != Strategic'],
  },
  outputs: ['financial-model', 'sensitivity-table'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Calculation',
  tags: ['finance', 'npv', 'roi'],
});
