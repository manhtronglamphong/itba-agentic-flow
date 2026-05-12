/** @file Prioritization — @babok BABOK v3 §10.22 */
import { buildTechnique } from '../_helpers.js';

export const Prioritization = buildTechnique({
  techniqueId: 'prioritization',
  name: 'Prioritization',
  baBookRef: '§10.22',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['solution', 'change'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 3],
    problemTypes: ['scope-control', 'value-vs-effort'],
    analyticalObjectives: ['order-by-value', 'rank-must-vs-nice'],
    notApplicableWhen: [],
  },
  outputs: ['priority-list', 'moscow-matrix'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['moscow', 'rice', 'value-effort'],
});
