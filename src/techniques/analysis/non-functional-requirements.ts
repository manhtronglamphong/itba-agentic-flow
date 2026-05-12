/** @file Non-Functional Requirements Analysis — @babok BABOK v3 §10.19.1 */
import { buildTechnique } from '../_helpers.js';

export const NonFunctionalRequirements = buildTechnique({
  techniqueId: 'non-functional-requirements',
  name: 'Non-Functional Requirements Analysis',
  baBookRef: '§10.19.1',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['value', 'context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['quality-attributes', 'performance-design', 'security-design'],
    analyticalObjectives: ['define-nfr', 'specify-quality'],
    notApplicableWhen: [],
  },
  outputs: ['nfr-document'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Workshop',
  tags: ['nfr', 'quality'],
});
