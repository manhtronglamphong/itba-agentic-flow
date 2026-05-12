/** @file Decision Modeling — @babok BABOK v3 §10.13 (DMN) */
import { buildTechnique } from '../_helpers.js';

export const DecisionModeling = buildTechnique({
  techniqueId: 'decision-modeling',
  name: 'Decision Modeling',
  baBookRef: '§10.13',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['rule-based-decisions', 'dmn-modeling'],
    analyticalObjectives: ['codify-decisions', 'separate-from-process'],
    notApplicableWhen: ['No repeatable decisions in scope'],
  },
  outputs: ['dmn-model', 'decision-table'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['dmn', 'decisions'],
});
