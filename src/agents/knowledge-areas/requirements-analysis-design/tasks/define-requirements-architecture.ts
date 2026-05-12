/**
 * @file RADD 7.4 — Define Requirements Architecture
 * @babok BABOK v3 §7.4
 *
 * NOTE: This task was MISSING in the legacy registry. Created from scratch per gap analysis.
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const DefineRequirementsArchitectureTask: BABOKTask = {
  taskRef: 'RADD-7.4',
  knowledgeArea: 'RequirementsAnalysisAndDesignDefinition',
  name: 'Define Requirements Architecture',
  businessIntent:
    'Organize requirements into a coherent structure — by capability, by user journey, ' +
    'by data domain, by service. Without architecture, the requirements set is a flat ' +
    'list that cannot be prioritized, traced, or maintained at scale.',
  baccmDimensionsServed: ['solution'],
  triggerConditions: [],
  preconditions: ['RADD-7.1 produced multiple requirement artifacts'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'ProductBacklog', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'CapabilityMap', source: 'StrategyAnalysis', required: false },
  ],
  outputs: [
    { artifact: 'CapabilityRequirement', updatedBACCMDimensions: ['change', 'need'] },
    { artifact: 'TraceabilityMatrix', updatedBACCMDimensions: ['need', 'solution', 'value'] },
  ],
  applicableTechniques: [
    'functional-decomposition',
    'business-capability-analysis',
    'glossary',
    'data-dictionary',
  ],
  completionCriteria: [
    'Requirements grouped into hierarchy (Capability → Feature → Story OR equivalent per perspective)',
    'No duplicate requirements across groups',
  ],
  escalationConditions: ['Architecture conflicts with existing system architecture'],
  iterationConditions: ['New requirement set requires architectural rebalancing'],
  estimatedEffort: 'Medium',
  tags: ['architecture', 'requirements-structure'],
};
