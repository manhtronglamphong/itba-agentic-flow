/** @file Acceptance and Evaluation Criteria — @babok BABOK v3 §10.1 */
import { buildTechnique } from '../_helpers.js';

export const AcceptanceEvaluationCriteria = buildTechnique({
  techniqueId: 'acceptance-evaluation-criteria',
  name: 'Acceptance and Evaluation Criteria',
  baBookRef: '§10.1',
  primaryBACCMDimension: 'value',
  secondaryBACCMDimensions: ['solution'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null', 'value.measurableKPIs.length > 0'],
    uncertaintyRange: [1, 3],
    problemTypes: ['testability-definition', 'done-criteria'],
    analyticalObjectives: ['establish-pass-fail', 'enable-validation'],
    notApplicableWhen: ['solution.solutionSpace = null'],
  },
  outputs: ['acceptance-criteria-set', 'gherkin-scenarios'],
  timeInvestment: 'Low',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['bdd', 'testing'],
});
