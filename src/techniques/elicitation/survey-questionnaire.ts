/** @file Survey or Questionnaire — @babok BABOK v3 §10.33 */
import { buildTechnique } from '../_helpers.js';

export const SurveyQuestionnaire = buildTechnique({
  techniqueId: 'survey-questionnaire',
  name: 'Survey or Questionnaire',
  baBookRef: '§10.33',
  primaryBACCMDimension: 'stakeholder',
  secondaryBACCMDimensions: ['need', 'value'],
  applicableWhen: {
    baccmConditions: ['stakeholder.identified.length > 20'],
    uncertaintyRange: [1, 3],
    problemTypes: ['large-population-feedback', 'quantitative-validation'],
    analyticalObjectives: ['gather-quantitative-data', 'detect-distribution'],
    notApplicableWhen: ['stakeholder.identified.length < 10'],
  },
  outputs: ['survey-results', 'statistical-summary'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Survey',
  tags: ['quantitative', 'scale'],
});
