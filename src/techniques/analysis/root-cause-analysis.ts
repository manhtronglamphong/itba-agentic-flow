/**
 * @file Root Cause Analysis — @babok BABOK v3 §10.27
 *
 * Primary technique invoked by SA-6.1 Analyze Current State whenever
 * need.isNeedValidated = false or solution.isSolutionPresumed = true.
 */
import { buildTechnique } from '../_helpers.js';

export const RootCauseAnalysis = buildTechnique({
  techniqueId: 'root-cause-analysis',
  name: 'Root Cause Analysis',
  baBookRef: '§10.27',
  primaryBACCMDimension: 'need',
  secondaryBACCMDimensions: ['change', 'context'],
  applicableWhen: {
    baccmConditions: [
      'need.rootNeed = null',
      'need.isNeedValidated = false',
      'solution.isSolutionPresumed = true',
    ],
    uncertaintyRange: [2, 5],
    problemTypes: ['symptom-presented', 'performance-gap', 'complaint-driven'],
    analyticalObjectives: ['understand-cause', 'prevent-recurrence', 'validate-need'],
    notApplicableWhen: ['need.isNeedValidated = true AND need.rootNeed != null'],
  },
  outputs: [
    'cause-and-effect-diagram',
    'validated-problem-statement',
    'contributing-factors-list',
    'baccm-need-dimension-update',
  ],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  customJustification: (frame) =>
    `Selected because need.rootNeed is ${frame.need.rootNeed ?? 'undefined'} ` +
    `and need.clarity is ${frame.need.clarity}. RCA will validate whether ` +
    `stated need reflects true root cause before requirements work begins.`,
  tags: ['rca', '5-whys', 'fishbone'],
});
