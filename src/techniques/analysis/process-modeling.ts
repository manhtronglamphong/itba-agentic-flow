/** @file Process Modeling — @babok BABOK v3 §10.24 (BPMN) */
import { buildTechnique } from '../_helpers.js';

export const ProcessModeling = buildTechnique({
  techniqueId: 'process-modeling',
  name: 'Process Modeling',
  baBookRef: '§10.24',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['change', 'context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['process-design', 'bpmn-modeling'],
    analyticalObjectives: ['standardize-process', 'communicate-flow'],
    notApplicableWhen: [],
  },
  outputs: ['bpmn-process', 'process-narrative'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['bpmn', 'process'],
});
