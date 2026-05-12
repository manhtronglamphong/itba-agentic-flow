/**
 * @file BAPM 3.1 — Plan Business Analysis Approach
 * @babok BABOK v3 §3.1
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const PlanBAApproachTask: BABOKTask = {
  taskRef: 'BAPM-3.1',
  knowledgeArea: 'BusinessAnalysisPlanningAndMonitoring',
  name: 'Plan Business Analysis Approach',
  businessIntent:
    'Define HOW business analysis will be conducted for this engagement. ' +
    'The approach must be aligned to the delivery model (Agile/Waterfall/Hybrid), ' +
    'BABOK perspective (Agile/IT/BPM/BI/BusinessArchitecture), and organizational ' +
    'governance. Without an approved approach, every downstream task lacks a frame ' +
    'for cadence, deliverable formality, and review ritual.',
  baccmDimensionsServed: ['change', 'context'],
  triggerConditions: ['context.deliveryModel = null', 'context.clarity != Clear'],
  preconditions: [],
  inputs: [
    { artifact: 'BACCMFrameSnapshot', source: 'External', required: true },
  ],
  outputs: [
    {
      artifact: 'ExecutionPlan',
      updatedBACCMDimensions: ['change', 'context'],
      description:
        'Documents approach_type, execution_path, cadence, BABOK performance targets.',
    },
  ],
  applicableTechniques: [
    'decision-analysis',
    'estimation',
    'organizational-modelling',
    'reviews',
  ],
  completionCriteria: [
    'context.deliveryModel is non-null',
    'context.perspective is non-null',
    'ExecutionPlan artifact is Draft or higher',
    'Gate decision owners identified per phase',
  ],
  escalationConditions: [
    'Sponsor refuses to commit to a delivery model',
    'Conflicting mandates between PMO and product team',
  ],
  iterationConditions: [
    'Context changes mid-engagement (e.g., new regulatory mandate)',
  ],
  estimatedEffort: 'Small',
  tags: ['planning', 'governance', 'cadence'],
};
