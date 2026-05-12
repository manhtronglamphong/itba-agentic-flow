/** @file Organizational Modelling — @babok BABOK v3 §10.21 */
import { buildTechnique } from '../_helpers.js';

export const OrganizationalModelling = buildTechnique({
  techniqueId: 'organizational-modelling',
  name: 'Organizational Modelling',
  baBookRef: '§10.21',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['stakeholder.identified.length = 0'],
    uncertaintyRange: [2, 4],
    problemTypes: ['org-design', 'reporting-structure', 'role-mapping'],
    analyticalObjectives: ['surface-org-structure'],
    notApplicableWhen: [],
  },
  outputs: ['org-model'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['org-design'],
});
