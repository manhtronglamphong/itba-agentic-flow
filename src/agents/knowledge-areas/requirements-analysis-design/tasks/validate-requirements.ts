/**
 * @file RADD 7.3 — Validate Requirements
 * @babok BABOK v3 §7.3
 *
 * Validation = "Did we build the right requirement?" (alignment with business need).
 * Distinct from Verification (RADD-7.2) = "Did we build the requirement right?"
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const ValidateRequirementsTask: BABOKTask = {
  taskRef: 'RADD-7.3',
  knowledgeArea: 'RequirementsAnalysisAndDesignDefinition',
  name: 'Validate Requirements',
  businessIntent:
    'Confirm that requirements deliver the value stated in the BACCM Value dimension ' +
    'and address the BACCM Need. Validation cross-checks the requirement set against ' +
    'the business case and the success metrics. This task also handles 7.6 Analyze ' +
    'Potential Value and Recommend Solution from the legacy BABOK numbering.',
  baccmDimensionsServed: ['value', 'need', 'solution'],
  triggerConditions: [],
  preconditions: ['RADD-7.2 Verify Requirements passed'],
  inputs: [
    { artifact: 'SRS', source: 'RequirementsAnalysisAndDesignDefinition', required: false },
    { artifact: 'BusinessCase', source: 'StrategyAnalysis', required: true },
    { artifact: 'KPIFramework', source: 'StrategyAnalysis', required: true },
  ],
  outputs: [
    {
      artifact: 'TraceabilityMatrix',
      updatedBACCMDimensions: ['need', 'solution', 'value'],
    },
  ],
  applicableTechniques: [
    'reviews',
    'business-cases',
    'financial-analysis',
    'acceptance-evaluation-criteria',
    'metrics-and-kpis',
  ],
  completionCriteria: [
    'Every requirement traces to a BACCM Need AND a Value KPI',
    'Business case projection ≥ minimum threshold',
    'Sponsor approves value alignment',
  ],
  escalationConditions: ['Validation reveals requirements deliver insufficient value'],
  iterationConditions: ['New KPI targets force re-validation'],
  estimatedEffort: 'Small',
  tags: ['validation', 'business-value', 'value-recommendation'],
};
