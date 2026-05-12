/** @file SWOT Analysis — @babok BABOK v3 §10.32 */
import { buildTechnique } from '../_helpers.js';

export const SWOTAnalysis = buildTechnique({
  techniqueId: 'swot-analysis',
  name: 'SWOT Analysis',
  baBookRef: '§10.32',
  primaryBACCMDimension: 'context',
  secondaryBACCMDimensions: ['need', 'value'],
  applicableWhen: {
    baccmConditions: ['context.clarity != Clear', 'change.type != null'],
    uncertaintyRange: [2, 4],
    problemTypes: ['strategic-positioning', 'change-readiness'],
    analyticalObjectives: ['structure-context'],
    notApplicableWhen: [],
  },
  outputs: ['swot-canvas'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['swot', 'strategic'],
});
