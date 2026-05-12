/** @file Data Dictionary — @babok BABOK v3 §10.9 */
import { buildTechnique } from '../_helpers.js';

export const DataDictionary = buildTechnique({
  techniqueId: 'data-dictionary',
  name: 'Data Dictionary',
  baBookRef: '§10.9',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['data-governance', 'integration-design'],
    analyticalObjectives: ['canonicalize-data-vocabulary'],
    notApplicableWhen: ['Pure UI work with no new data'],
  },
  outputs: ['data-dictionary'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['data', 'governance'],
});
