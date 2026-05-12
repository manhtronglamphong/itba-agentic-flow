/** @file State Modeling — @babok BABOK v3 §10.31 */
import { buildTechnique } from '../_helpers.js';

export const StateModeling = buildTechnique({
  techniqueId: 'state-modeling',
  name: 'State Modeling',
  baBookRef: '§10.31',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['lifecycle-modeling', 'state-machine-design'],
    analyticalObjectives: ['identify-states-and-transitions'],
    notApplicableWhen: ['Stateless system'],
  },
  outputs: ['state-machine-diagram'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['state-machine', 'uml'],
});
