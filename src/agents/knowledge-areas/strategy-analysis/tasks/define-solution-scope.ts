/**
 * @file SA 6.5 — Define Solution Scope
 * @babok BABOK v3 §6.5
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const DefineSolutionScopeTask: BABOKTask = {
  taskRef: 'SA-6.5',
  knowledgeArea: 'StrategyAnalysis',
  name: 'Define Solution Scope',
  businessIntent:
    'Establish the boundary of what is IN and OUT of the solution. Without a written ' +
    'scope, every CR risks becoming "of course it was in scope" / "we never agreed to ' +
    'that" disputes. Scope is locked at the Phase 1 baseline gate.',
  baccmDimensionsServed: ['solution', 'change', 'context'],
  triggerConditions: [],
  preconditions: ['SA-6.4 Define Change Strategy completed'],
  inputs: [
    { artifact: 'ChangePlan', source: 'StrategyAnalysis', required: true },
    { artifact: 'BusinessCase', source: 'StrategyAnalysis', required: true },
  ],
  outputs: [
    { artifact: 'SolutionScope', updatedBACCMDimensions: ['solution', 'change', 'context'] },
  ],
  applicableTechniques: [
    'scope-modeling',
    'functional-decomposition',
    'use-cases-and-scenarios',
    'context-diagrams' as string, // Note: maps to context-diagram artifact
  ],
  completionCriteria: [
    'SolutionScope artifact has explicit IN / OUT lists',
    'Scope is signed off by decision authority',
  ],
  escalationConditions: ['Sponsor refuses to confirm scope boundary'],
  iterationConditions: ['CR moves an item across the IN/OUT boundary'],
  estimatedEffort: 'Small',
  tags: ['scope', 'boundary'],
};
