/** @file Process Analysis — @babok BABOK v3 §10.23 */
import { buildTechnique } from '../_helpers.js';

export const ProcessAnalysis = buildTechnique({
  techniqueId: 'process-analysis',
  name: 'Process Analysis',
  baBookRef: '§10.23',
  primaryBACCMDimension: 'context',
  secondaryBACCMDimensions: ['need', 'change'],
  applicableWhen: {
    baccmConditions: ['solution.isCurrentSolutionAssessed = false'],
    uncertaintyRange: [2, 4],
    problemTypes: ['as-is-process-discovery', 'bottleneck-identification'],
    analyticalObjectives: ['surface-process-inefficiency'],
    notApplicableWhen: [],
  },
  outputs: ['as-is-analysis-report', 'pain-point-map'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['as-is', 'process'],
});
