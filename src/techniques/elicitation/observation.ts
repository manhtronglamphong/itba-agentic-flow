/** @file Observation — @babok BABOK v3 §10.20 */
import { buildTechnique } from '../_helpers.js';

export const Observation = buildTechnique({
  techniqueId: 'observation',
  name: 'Observation',
  baBookRef: '§10.20',
  primaryBACCMDimension: 'context',
  secondaryBACCMDimensions: ['need', 'solution'],
  applicableWhen: {
    baccmConditions: [
      'solution.isCurrentSolutionAssessed = false',
      'context.clarity != Clear',
    ],
    uncertaintyRange: [3, 5],
    problemTypes: ['workflow-understanding', 'usability-issues', 'tacit-process'],
    analyticalObjectives: ['surface-actual-behavior', 'detect-workarounds'],
    notApplicableWhen: ['Process is fully digitized + logged elsewhere'],
  },
  outputs: ['observation-notes', 'workflow-diagram'],
  timeInvestment: 'High',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Observation',
  tags: ['ethnographic', 'as-is'],
});
