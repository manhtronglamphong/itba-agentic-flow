/**
 * @file RADD 7.2 — Verify Requirements
 * @babok BABOK v3 §7.2
 *
 * Verification = "Did we build the requirement right?" (internal consistency).
 * Distinct from Validation (RADD-7.3) = "Did we build the right requirement?"
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const VerifyRequirementsTask: BABOKTask = {
  taskRef: 'RADD-7.2',
  knowledgeArea: 'RequirementsAnalysisAndDesignDefinition',
  name: 'Verify Requirements',
  businessIntent:
    'Check that requirements meet quality criteria — INVEST for stories, completeness ' +
    '+ consistency for SRS, unambiguity for acceptance criteria. Verification is ' +
    'internal: are the requirements correct as written?',
  baccmDimensionsServed: ['solution'],
  triggerConditions: [],
  preconditions: ['RADD-7.1 Specify and Model Requirements produced at least one artifact'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'ProductBacklog', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'BDDScenarios', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
  ],
  outputs: [
    { artifact: 'SRS', updatedBACCMDimensions: ['solution'] },
  ],
  applicableTechniques: [
    'reviews',
    'acceptance-evaluation-criteria',
    'prioritization',
    'item-tracking',
  ],
  completionCriteria: [
    'All requirements pass INVEST check (Independent, Negotiable, Valuable, Estimable, Small, Testable)',
    'Zero contradictions detected across requirements',
    'Acceptance criteria are testable',
  ],
  escalationConditions: ['Requirement defect rate exceeds threshold'],
  iterationConditions: ['Verification surfaces defects — re-specify'],
  estimatedEffort: 'Small',
  tags: ['verification', 'invest', 'quality'],
};
