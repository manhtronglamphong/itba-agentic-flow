/** @file Estimation — @babok BABOK v3 §10.13.1 */
import { buildTechnique } from '../_helpers.js';

export const Estimation = buildTechnique({
  techniqueId: 'estimation',
  name: 'Estimation',
  baBookRef: '§10.13.1',
  primaryBACCMDimension: 'change',
  secondaryBACCMDimensions: ['value', 'solution'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [2, 4],
    problemTypes: ['sizing', 'forecasting'],
    analyticalObjectives: ['quantify-effort-or-cost'],
    notApplicableWhen: [],
  },
  outputs: ['estimate-report', 'range-forecast'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['estimation', 'forecasting'],
});
