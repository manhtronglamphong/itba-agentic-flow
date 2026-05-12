/** @file Force Field Analysis — @babok BABOK v3 §10.15.2 */
import { buildTechnique } from '../_helpers.js';

export const ForceFieldAnalysis = buildTechnique({
  techniqueId: 'force-field-analysis',
  name: 'Force Field Analysis',
  baBookRef: '§10.15.2',
  primaryBACCMDimension: 'change',
  secondaryBACCMDimensions: ['stakeholder'],
  applicableWhen: {
    baccmConditions: ['change.type != null', 'stakeholder.hasConflictingInterests = true'],
    uncertaintyRange: [2, 4],
    problemTypes: ['change-readiness', 'adoption-risk'],
    analyticalObjectives: ['surface-driving-restraining-forces'],
    notApplicableWhen: [],
  },
  outputs: ['force-field-diagram'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['change-management', 'lewin'],
});
