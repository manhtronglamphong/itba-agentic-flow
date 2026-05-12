/** @file Lessons Learned — @babok BABOK v3 §10.17.1 */
import { buildTechnique } from '../_helpers.js';

export const LessonsLearned = buildTechnique({
  techniqueId: 'lessons-learned',
  name: 'Lessons Learned',
  baBookRef: '§10.17.1',
  primaryBACCMDimension: 'change',
  secondaryBACCMDimensions: ['value'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 5],
    problemTypes: ['retrospective', 'continuous-improvement'],
    analyticalObjectives: ['capture-experience'],
    notApplicableWhen: [],
  },
  outputs: ['lessons-learned-log'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['retrospective', 'continuous-improvement'],
});
