/** @file Interface Analysis — @babok BABOK v3 §10.16 */
import { buildTechnique } from '../_helpers.js';

export const InterfaceAnalysis = buildTechnique({
  techniqueId: 'interface-analysis',
  name: 'Interface Analysis',
  baBookRef: '§10.16',
  primaryBACCMDimension: 'solution',
  secondaryBACCMDimensions: ['context'],
  applicableWhen: {
    baccmConditions: ['solution.solutionSpace != null'],
    uncertaintyRange: [1, 3],
    problemTypes: ['integration-design', 'api-contract', 'data-handoff'],
    analyticalObjectives: ['identify-touchpoints', 'specify-interfaces'],
    notApplicableWhen: ['solution.solutionSpace = null'],
  },
  outputs: ['interface-spec', 'integration-diagram'],
  timeInvestment: 'Medium',
  stakeholderCollaborationRequired: true,
  preferredFacilitationMode: 'Modeling',
  tags: ['integration', 'api'],
});
