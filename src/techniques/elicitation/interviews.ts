/** @file Interviews — @babok BABOK v3 §10.17 */
import { buildTechnique } from '../_helpers.js';

export const Interviews = buildTechnique({
  techniqueId: 'interviews',
  name: 'Interviews',
  baBookRef: '§10.17',
  primaryBACCMDimension: 'need',
  secondaryBACCMDimensions: ['stakeholder', 'value'],
  applicableWhen: {
    baccmConditions: ['need.isNeedValidated = false', 'stakeholder.identified.length > 0'],
    uncertaintyRange: [2, 5],
    problemTypes: ['need-elicitation', 'stakeholder-perspective', 'tacit-knowledge'],
    analyticalObjectives: ['surface-needs', 'validate-assumptions'],
    notApplicableWhen: ['stakeholder.identified.length = 0'],
  },
  outputs: ['interview-notes', 'verbatim-quotes', 'theme-map'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Interview',
  tags: ['elicitation', '1-on-1'],
});
