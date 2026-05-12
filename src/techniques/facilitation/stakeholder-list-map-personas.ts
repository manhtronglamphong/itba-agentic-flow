/** @file Stakeholder List, Map, or Personas — @babok BABOK v3 §10.30.1 */
import { buildTechnique } from '../_helpers.js';

export const StakeholderListMapPersonas = buildTechnique({
  techniqueId: 'stakeholder-list-map-personas',
  name: 'Stakeholder List, Map, or Personas',
  baBookRef: '§10.30.1',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['value', 'need'],
  applicableWhen: {
    baccmConditions: ['stakeholder.identified.length < 5'],
    uncertaintyRange: [2, 5],
    problemTypes: ['stakeholder-discovery', 'persona-design'],
    analyticalObjectives: ['enumerate-stakeholders', 'classify-influence'],
    notApplicableWhen: [],
  },
  outputs: ['stakeholder-map', 'persona-set'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['stakeholder', 'persona'],
});
