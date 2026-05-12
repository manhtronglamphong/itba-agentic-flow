/** @file Focus Groups — @babok BABOK v3 §10.14 */
import { buildTechnique } from '../_helpers.js';

export const FocusGroups = buildTechnique({
  techniqueId: 'focus-groups',
  name: 'Focus Groups',
  baBookRef: '§10.14',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['need', 'value'],
  applicableWhen: {
    baccmConditions: ['stakeholder.identified.length > 5', 'need.clarity != Clear'],
    uncertaintyRange: [2, 4],
    problemTypes: ['user-research', 'sentiment-surface', 'qualitative-insight'],
    analyticalObjectives: ['qualitative-data', 'group-dynamics'],
    notApplicableWhen: ['Insufficient diversity in stakeholder pool'],
  },
  outputs: ['focus-group-transcript', 'theme-summary'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['user-research', 'qualitative'],
});
