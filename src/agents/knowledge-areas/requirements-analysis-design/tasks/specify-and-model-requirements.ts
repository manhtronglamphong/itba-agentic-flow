/**
 * @file RADD 7.1 — Specify and Model Requirements
 * @babok BABOK v3 §7.1
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const SpecifyAndModelRequirementsTask: BABOKTask = {
  taskRef: 'RADD-7.1',
  knowledgeArea: 'RequirementsAnalysisAndDesignDefinition',
  name: 'Specify and Model Requirements',
  businessIntent:
    'Express requirements in formal, verifiable form — using the modeling notation ' +
    'appropriate to the BABOK perspective (UserStory for Agile, BPMN for BPM, UseCase ' +
    'for IT, etc.). Each requirement traces upward to a BACCM Need and downward to a ' +
    'Solution component.',
  baccmDimensionsServed: ['solution', 'need'],
  triggerConditions: ['need.isNeedValidated = true'],
  preconditions: [
    'SA-6.1 Analyze Current State completed',
    'EC-4.3 Confirm Elicitation completed',
  ],
  inputs: [
    { artifact: 'CurrentStateAssessment', source: 'StrategyAnalysis', required: true },
    { artifact: 'FutureStateModel', source: 'StrategyAnalysis', required: false },
    { artifact: 'ElicitationNotes', source: 'ElicitationAndCollaboration', required: true },
    { artifact: 'CapabilityGapAnalysis', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    { artifact: 'SRS', updatedBACCMDimensions: ['solution'] },
    { artifact: 'BRD', updatedBACCMDimensions: ['need', 'value', 'change', 'context'] },
    { artifact: 'BPMNProcess', updatedBACCMDimensions: ['change', 'context', 'solution'] },
    { artifact: 'ERDModel', updatedBACCMDimensions: ['solution', 'context'] },
    { artifact: 'StateModel', updatedBACCMDimensions: ['solution', 'context'] },
    { artifact: 'SequenceDiagram', updatedBACCMDimensions: ['solution', 'stakeholder'] },
    { artifact: 'BDDScenarios', updatedBACCMDimensions: ['solution', 'value'] },
    { artifact: 'UseCase', updatedBACCMDimensions: ['solution', 'stakeholder', 'value'] },
  ],
  applicableTechniques: [
    'use-cases-and-scenarios',
    'user-stories',
    'process-modeling',
    'data-modeling',
    'state-modeling',
    'sequence-diagrams',
    'business-rules-analysis',
    'functional-decomposition',
    'non-functional-requirements',
    'data-flow-diagrams',
    'decision-modeling',
    'decision-analysis',
    'acceptance-evaluation-criteria',
    'data-dictionary',
    'glossary',
    'interface-analysis',
    'concept-modelling' as string,
  ],
  completionCriteria: [
    'SRS or ProductBacklog is Draft',
    'BPMN diagrams cover the AS-IS and TO-BE processes',
    'BDD scenarios cover all acceptance criteria',
    'Every requirement traces to a BACCM Need',
  ],
  escalationConditions: ['Requirement contradicts a locked phase_1 baseline'],
  iterationConditions: [
    'Verification (RADD-7.2) finds defects',
    'Validation (RADD-7.3) shows misalignment with business need',
  ],
  estimatedEffort: 'Large',
  tags: ['requirements', 'modeling', 'specification'],
};
