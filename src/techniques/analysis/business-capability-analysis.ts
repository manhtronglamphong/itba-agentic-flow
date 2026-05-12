/** @file Business Capability Analysis — @babok BABOK v3 §10.4 */
import { buildTechnique } from '../_helpers.js';

export const BusinessCapabilityAnalysis = buildTechnique({
  techniqueId: 'business-capability-analysis',
  name: 'Business Capability Analysis',
  baBookRef: '§10.4',
  primaryBACCMDimension: 'change',
  secondaryBACCMDimensions: ['need', 'context'],
  applicableWhen: {
    baccmConditions: ['change.impactScope = null', 'need.rootNeed = null'],
    uncertaintyRange: [2, 4],
    problemTypes: ['enterprise-design', 'capability-gap', 'strategic-planning'],
    analyticalObjectives: ['map-capabilities', 'identify-gaps'],
    notApplicableWhen: ['Tactical-only changes with no enterprise scope'],
  },
  outputs: ['capability-map', 'gap-heatmap'],
  timeInvestment: 'High',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['enterprise-architecture', 'capability'],
});
