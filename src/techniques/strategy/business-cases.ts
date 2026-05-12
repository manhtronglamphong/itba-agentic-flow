/** @file Business Cases — @babok BABOK v3 §10.5.1 */
import { buildTechnique } from '../_helpers.js';

export const BusinessCases = buildTechnique({
  techniqueId: 'business-cases',
  name: 'Business Cases',
  baBookRef: '§10.5.1',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['need', 'change'],
  applicableWhen: {
    baccmConditions: ['change.impactScope != null', 'value.measurableKPIs.length > 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['investment-justification', 'sponsor-approval'],
    analyticalObjectives: ['articulate-roi', 'enable-funding-decision'],
    notApplicableWhen: ['value.measurableKPIs.length = 0'],
  },
  outputs: ['business-case'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['business-case', 'roi'],
});
