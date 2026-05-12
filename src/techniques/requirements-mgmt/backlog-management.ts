/** @file Backlog Management — @babok BABOK v3 §10.2 */
import { buildTechnique } from '../_helpers.js';

export const BacklogManagement = buildTechnique({
  techniqueId: 'backlog-management',
  name: 'Backlog Management',
  baBookRef: '§10.2',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['value', 'need'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 3],
    problemTypes: ['agile-delivery', 'continuous-prioritization'],
    analyticalObjectives: ['order-work-by-value'],
    notApplicableWhen: ['context.deliveryModel = Waterfall'],
    applicableDeliveryModels: ['Agile', 'Scrum', 'Kanban', 'SAFe', 'Hybrid'],
  },
  outputs: ['product-backlog'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'AsyncReview',
  tags: ['agile', 'backlog'],
});
