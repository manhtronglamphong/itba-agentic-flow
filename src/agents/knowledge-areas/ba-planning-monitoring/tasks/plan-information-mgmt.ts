/**
 * @file BAPM 3.4 — Plan Business Analysis Information Management
 * @babok BABOK v3 §3.4
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const PlanInformationManagementTask: BABOKTask = {
  taskRef: 'BAPM-3.4',
  knowledgeArea: 'BusinessAnalysisPlanningAndMonitoring',
  name: 'Plan Business Analysis Information Management',
  businessIntent:
    'Define how BA artifacts are stored, versioned, accessed, and retained. ' +
    'Without an explicit plan, artifacts scatter across systems, traceability ' +
    'breaks, and compliance (e.g., 5-year retention for securities-related ' +
    'BA artifacts) becomes impossible to prove.',
  baccmDimensionsServed: ['context'],
  triggerConditions: [],
  preconditions: ['BAPM-3.1 Plan BA Approach completed'],
  inputs: [
    { artifact: 'ExecutionPlan', source: 'BusinessAnalysisPlanningAndMonitoring', required: true },
  ],
  outputs: [
    {
      artifact: 'GlossaryEntry',
      updatedBACCMDimensions: ['context'],
      description: 'Defines artifact taxonomy, naming, retention, access control.',
    },
  ],
  applicableTechniques: ['glossary', 'document-analysis'],
  completionCriteria: [
    'Artifact storage location defined (e.g., workspace/artifacts/)',
    'Retention policy stated with regulatory backing',
    'Access control defined per artifact class',
  ],
  escalationConditions: [
    'Compliance team requires storage in a system not supported by team',
  ],
  iterationConditions: [
    'New regulation changes retention requirements',
  ],
  estimatedEffort: 'Small',
  tags: ['information-management', 'compliance'],
};
