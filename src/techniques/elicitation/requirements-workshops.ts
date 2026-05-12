/** @file Requirements Workshops — @babok BABOK v3 §10.26 */
import { buildTechnique } from '../_helpers.js';

export const RequirementsWorkshops = buildTechnique({
  techniqueId: 'requirements-workshops',
  name: 'Requirements Workshops',
  baBookRef: '§10.26',
  primaryBACCMDimension: 'need',
  secondaryBACCMDimensions: ['solution', 'stakeholder'],
  applicableWhen: {
    baccmConditions: [
      'stakeholder.identified.length >= 3',
      'need.isNeedValidated = false',
    ],
    uncertaintyRange: [2, 5],
    problemTypes: ['multi-stakeholder-need', 'cross-functional-design'],
    analyticalObjectives: ['rapid-convergence', 'shared-understanding'],
    notApplicableWhen: ['Cannot assemble cross-functional group'],
  },
  outputs: ['workshop-outputs', 'decision-log'],
  timeInvestment: 'High',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['workshop', 'multi-stakeholder'],
});
