/** @file Sequence Diagrams — @babok BABOK v3 §10.30 */
import { buildTechnique } from '../_helpers.js';

export const SequenceDiagrams = buildTechnique({
  techniqueId: 'sequence-diagrams',
  name: 'Sequence Diagrams',
  baBookRef: '§10.30',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['stakeholder'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['interaction-design', 'temporal-flow'],
    analyticalObjectives: ['visualize-message-sequence'],
    notApplicableWhen: [],
  },
  outputs: ['sequence-diagram'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['uml', 'interaction'],
});
