/** @file Data Flow Diagrams — @babok BABOK v3 §10.10 */
import { buildTechnique } from '../_helpers.js';

export const DataFlowDiagrams = buildTechnique({
  techniqueId: 'data-flow-diagrams',
  name: 'Data Flow Diagrams',
  baBookRef: '§10.10',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['data-flow-design', 'system-context'],
    analyticalObjectives: ['visualize-data-movement'],
    notApplicableWhen: ['UI-only changes'],
  },
  outputs: ['dfd-diagram'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['dfd', 'modeling'],
});
