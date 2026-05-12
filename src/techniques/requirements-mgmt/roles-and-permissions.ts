/** @file Roles and Permissions Matrix (RACI) — @babok BABOK v3 §10.28 */
import { buildTechnique } from '../_helpers.js';

export const RolesAndPermissions = buildTechnique({
  techniqueId: 'roles-and-permissions',
  name: 'Roles and Permissions Matrix',
  baBookRef: '§10.28',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['change'],
  applicableWhen: {
    baccmConditions: ['stakeholder.identified.length > 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['raci-design', 'access-control'],
    analyticalObjectives: ['allocate-responsibilities'],
    notApplicableWhen: ['stakeholder.identified.length = 0'],
  },
  outputs: ['raci-matrix'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['raci', 'governance'],
});
