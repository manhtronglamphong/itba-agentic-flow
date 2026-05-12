/** @file User Stories — @babok BABOK v3 §10.34 */
import { buildTechnique } from '../_helpers.js';

export const UserStories = buildTechnique({
  techniqueId: 'user-stories',
  name: 'User Stories',
  baBookRef: '§10.34',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['need', 'value'],
  applicableWhen: {
    baccmConditions: [],
    uncertaintyRange: [1, 3],
    problemTypes: ['agile-requirement-format'],
    analyticalObjectives: ['express-need-as-user-value'],
    notApplicableWhen: ['context.deliveryModel = Waterfall'],
    applicableDeliveryModels: ['Agile', 'Scrum', 'Kanban', 'SAFe', 'Hybrid'],
  },
  outputs: ['user-story-set'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['agile', 'story'],
});
