/** @file Glossary — @babok BABOK v3 §10.15.1 */
import { buildTechnique } from '../_helpers.js';

export const Glossary = buildTechnique({
  techniqueId: 'glossary',
  name: 'Glossary',
  baBookRef: '§10.15.1',
  primaryBACCMDimension: 'context',
  secondaryBACCMDimensions: ['solution'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 5],
    problemTypes: ['terminology-alignment'],
    analyticalObjectives: ['canonicalize-terms'],
    notApplicableWhen: [],
  },
  outputs: ['glossary'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: false,
  preferredFacilitationMode: 'AsyncReview',
  tags: ['vocabulary'],
});
