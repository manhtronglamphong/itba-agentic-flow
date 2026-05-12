/** @file Collaborative Games — @babok BABOK v3 §10.8 */
import { buildTechnique } from '../_helpers.js';

export const CollaborativeGames = buildTechnique({
  techniqueId: 'collaborative-games',
  name: 'Collaborative Games',
  baBookRef: '§10.8',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['need', 'value'],
  applicableWhen: {
    baccmConditions: [
      'stakeholder.hasConflictingInterests = true',
      'need.clarity != Clear',
    ],
    uncertaintyRange: [2, 5],
    problemTypes: ['stakeholder-alignment', 'priority-conflict'],
    analyticalObjectives: ['surface-tacit-knowledge', 'align-stakeholders'],
    notApplicableWhen: ['context.deliveryModel = Waterfall'],
  },
  outputs: ['game-outcome-summary', 'priority-ranking'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['gamification', 'alignment'],
});
