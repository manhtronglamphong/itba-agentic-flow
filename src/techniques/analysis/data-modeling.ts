/** @file Data Modeling — @babok BABOK v3 §10.11 */
import { buildTechnique } from '../_helpers.js';

export const DataModeling = buildTechnique({
  techniqueId: 'data-modeling',
  name: 'Data Modeling',
  baBookRef: '§10.11',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['data-design', 'erd-modeling'],
    analyticalObjectives: ['structure-data', 'identify-entities'],
    notApplicableWhen: ['No new data structures'],
  },
  outputs: ['erd-diagram', 'class-diagram'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['erd', 'data'],
});
