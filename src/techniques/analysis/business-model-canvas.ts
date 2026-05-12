/** @file Business Model Canvas — @babok BABOK v3 §10.5 */
import { buildTechnique } from '../_helpers.js';

export const BusinessModelCanvas = buildTechnique({
  techniqueId: 'business-model-canvas',
  name: 'Business Model Canvas',
  baBookRef: '§10.5',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['need', 'stakeholder'],
  applicableWhen: {
    baccmConditions: ['value.expectedValue = null', 'change.type = null'],
    uncertaintyRange: [3, 5],
    problemTypes: ['new-product', 'business-model-design'],
    analyticalObjectives: ['frame-value-proposition', 'identify-customer-segments'],
    notApplicableWhen: ['Operational changes within established business model'],
  },
  outputs: ['bmc-canvas'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['strategic', 'osterwalder'],
});
