/** @file Brainstorming — @babok BABOK v3 §10.7 */
import { buildTechnique } from '../_helpers.js';

export const Brainstorming = buildTechnique({
  techniqueId: 'brainstorming',
  name: 'Brainstorming',
  baBookRef: '§10.7',
  primaryBACCMDimension: 'need',
  secondaryBACCMDimensions: ['solution', 'stakeholder'],
  applicableWhen: {
    baccmConditions: ['need.rootNeed = null', 'solution.alternatives.length = 0'],
    uncertaintyRange: [3, 5],
    problemTypes: ['ideation', 'solution-discovery', 'option-generation'],
    analyticalObjectives: ['generate-alternatives', 'expand-thinking'],
    notApplicableWhen: ['need.isNeedValidated = true AND solution.alternatives.length > 3'],
  },
  outputs: ['idea-list', 'mind-map'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['ideation', 'group'],
});
