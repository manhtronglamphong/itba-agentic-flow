/**
 * @file E&C 4.2 — Conduct Elicitation
 * @babok BABOK v3 §4.2
 */
import type { BABOKTask } from '../../../../core/babok-task-contract.js';

export const ConductElicitationTask: BABOKTask = {
  taskRef: 'EC-4.2',
  knowledgeArea: 'ElicitationAndCollaboration',
  name: 'Conduct Elicitation',
  businessIntent:
    'Execute the elicitation activity — interview, workshop, observation, survey — ' +
    'with active listening, evidence-grounding, and real-time clarification. The BA ' +
    'separates StakeholderRequest (what they asked for) from BusinessNeed (the actual ' +
    'gap) and from SolutionIdea (a candidate response).',
  baccmDimensionsServed: ['need', 'stakeholder', 'value'],
  triggerConditions: ['need.isNeedValidated = false'],
  preconditions: ['EC-4.1 Prepare for Elicitation completed'],
  inputs: [
    { artifact: 'ElicitationPlan', source: 'ElicitationAndCollaboration', required: true },
  ],
  outputs: [
    {
      artifact: 'ElicitationNotes',
      updatedBACCMDimensions: ['need', 'stakeholder', 'value'],
    },
    {
      artifact: 'AssumptionRegistry',
      updatedBACCMDimensions: ['solution', 'context'],
    },
  ],
  applicableTechniques: [
    'interviews',
    'workshops',
    'observation',
    'brainstorming',
    'survey-questionnaire',
    'prototyping',
    'focus-groups',
    'collaborative-games',
  ],
  completionCriteria: [
    'Notes captured for every elicitation session',
    'Each request classified as StakeholderRequest / BusinessNeed / SolutionIdea',
    'Assumptions and constraints surfaced',
  ],
  escalationConditions: [
    'Stakeholder refuses to participate',
    'Information classified sensitive — needs Compliance review before recording',
  ],
  iterationConditions: [
    'Notes review surfaces new questions — schedule follow-up',
  ],
  estimatedEffort: 'Medium',
  tags: ['elicitation', 'execution', 'active-listening'],
};
