/** @file Scope Modeling — @babok BABOK v3 §10.29 */
import { buildTechnique } from '../_helpers.js';

export const ScopeModeling = buildTechnique({
  techniqueId: 'scope-modeling',
  name: 'Scope Modeling',
  baBookRef: '§10.29',
  primaryBACCMDimension: 'change',
  secondaryBACCMDimensions: ['solution', 'context'],
  applicableWhen: {
    baccmConditions: ['change.impactScope = null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['boundary-definition', 'scope-control'],
    analyticalObjectives: ['establish-scope-boundary'],
    notApplicableWhen: [],
  },
  outputs: ['scope-statement', 'context-diagram'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['scope', 'boundary'],
});
