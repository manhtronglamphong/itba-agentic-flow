/** @file Mind Mapping — @babok BABOK v3 §10.18 */
import { buildTechnique } from '../_helpers.js';

export const MindMapping = buildTechnique({
  techniqueId: 'mind-mapping',
  name: 'Mind Mapping',
  baBookRef: '§10.18',
  primaryBACCMDimension: 'need',
  secondaryBACCMDimensions: ['solution', 'context'],
  applicableWhen: {
    baccmConditions: ['need.clarity != Clear'],
    uncertaintyRange: [3, 5],
    problemTypes: ['exploration', 'problem-space-mapping'],
    analyticalObjectives: ['visualize-relationships', 'expand-thinking'],
    notApplicableWhen: [],
  },
  outputs: ['mind-map'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: false,
  preferredFacilitationMode: 'Workshop',
  tags: ['ideation', 'visualization'],
});
