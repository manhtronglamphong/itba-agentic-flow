/**
 * @file E&C 4.4 — Communicate Business Analysis Information
 * @babok BABOK v3 §4.4
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const CommunicateBAInfoTask: BABOKTask = {
  taskRef: 'EC-4.4',
  knowledgeArea: 'ElicitationAndCollaboration',
  name: 'Communicate Business Analysis Information',
  businessIntent:
    'Hand off BA outputs to those who need them: dev team (SRS + BDD), exec sponsor ' +
    '(business case summary), QA (test cases), Compliance (DPIA, audit trail). ' +
    'Communication adapts to the perspective (Agile / IT / BPM) and to each ' +
    'audience\'s vocabulary.',
  baccmDimensionsServed: ['stakeholder', 'solution'],
  triggerConditions: [],
  preconditions: ['Required outputs from RADD or SE are available'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'BDDScenarios', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'BACCMQuickAssessment', source: 'External', required: true },
  ],
  outputs: [
    {
      artifact: 'HandoffPackage',
      updatedBACCMDimensions: ['solution', 'change', 'stakeholder'],
      description: 'Packaged for downstream consumer with perspective-specific framing.',
    },
  ],
  applicableTechniques: ['reviews', 'workshops', 'document-analysis'],
  completionCriteria: [
    'HandoffPackage accepted by receiving team',
    'Receiving team confirms understanding via short Q&A',
  ],
  escalationConditions: ['Receiving team rejects scope or terminology'],
  iterationConditions: ['Receiving team raises clarification — feed back to RADD'],
  estimatedEffort: 'Small',
  tags: ['handoff', 'communication'],
};
