/**
 * @file BABOK Task Contract
 *
 * Every BABOK task (e.g., 6.3.1 Analyze Current State, 4.2 Conduct Elicitation)
 * is implemented as a TypeScript module conforming to the BABOKTask interface
 * defined here.
 *
 * @babok BABOK v3 Chapters 3–8 — Knowledge Area task catalogs
 *
 * --------------------------------------------------------------------------
 * SEMANTIC PRINCIPLE
 * --------------------------------------------------------------------------
 * Tasks are ATOMIC UNITS of analytical work with defined I/O.
 * They are NOT phases. They are NOT sequential by default.
 * The orchestrator's execution-planner selects which tasks to invoke
 * based on the BACCMFrame, never via hard-coded sequence.
 *
 * Each task explicitly declares:
 *   - Which BACCM dimensions it serves
 *   - Which KA it belongs to
 *   - Which trigger conditions cause its invocation
 *   - Which techniques are applicable (selected by Phase 4 registry)
 *   - Concrete, measurable completion criteria
 *   - Escalation and iteration conditions
 */

import type { BACCMDimensionKey, KnowledgeArea } from './baccm-ontology.js';

// ============================================================
// ARTIFACT REFERENCES (forward declaration)
// Full type lives in babok-artifact-contract.ts
// ============================================================

/**
 * Lightweight reference to an artifact type. The full Artifact interface
 * is defined in babok-artifact-contract.ts; this string type is the discriminator.
 * Tasks reference artifacts by type name to avoid circular imports.
 */
export type ArtifactType = string;

// ============================================================
// TASK I/O
// ============================================================

/**
 * An input artifact required (or optional) for a task to execute.
 */
export interface TaskInput {
  /** Type of artifact expected (matches an ArtifactType in the artifact registry). */
  artifact: ArtifactType;
  /** Where this artifact typically comes from. */
  source: KnowledgeArea | 'Stakeholder' | 'DocumentAnalysis' | 'External';
  /** If true, task cannot execute without this input. */
  required: boolean;
  /** Optional human-readable description of the input. */
  description?: string;
}

/**
 * An output artifact a task produces. Every output declares which
 * BACCM dimensions it updates — the traceability engine uses this.
 */
export interface TaskOutput {
  artifact: ArtifactType;
  updatedBACCMDimensions: readonly BACCMDimensionKey[];
  /** Optional human-readable description of the output. */
  description?: string;
}

// ============================================================
// BABOK TASK INTERFACE
// ============================================================

/**
 * Every task file under `src/agents/knowledge-areas/{ka}/tasks/{task}.ts` MUST
 * export a constant of this type.
 *
 * The orchestrator's execution-planner reads this metadata to:
 *   1. Determine if the task is applicable (triggerConditions vs BACCMFrame)
 *   2. Check preconditions are satisfied
 *   3. Select techniques to use (applicableTechniques ∩ technique registry)
 *   4. Validate task completion (completionCriteria)
 *   5. Handle escalation or iteration as needed
 */
export interface BABOKTask {
  /**
   * BABOK section reference, e.g., 'SA-6.3.1' for Analyze Current State.
   * Format: '{KA-shorthand}-{chapter}.{section}.{subsection}'.
   */
  taskRef: string;

  /** The Knowledge Area this task belongs to. */
  knowledgeArea: KnowledgeArea;

  /** Human-readable task name as per BABOK v3 (e.g., 'Analyze Current State'). */
  name: string;

  /**
   * WHY this task exists — the business intent.
   * Should be a few sentences in plain English that a non-BA can understand.
   */
  businessIntent: string;

  /** Which BACCM dimensions this task primarily clarifies. */
  baccmDimensionsServed: readonly BACCMDimensionKey[];

  /**
   * Conditions that, when matched against the BACCMFrame, indicate this
   * task should be invoked. Each condition is a domain-specific predicate
   * evaluated by the execution-planner.
   *
   * Example:
   *   'need.isNeedValidated = false'
   *   'context.clarity != Clear'
   */
  triggerConditions: readonly string[];

  /**
   * Conditions that must already be true BEFORE this task can execute.
   * If a precondition is unmet, the orchestrator queues an earlier task.
   */
  preconditions: readonly string[];

  /** Input artifacts the task consumes. */
  inputs: readonly TaskInput[];

  /** Output artifacts the task produces (and which BACCM dimensions they update). */
  outputs: readonly TaskOutput[];

  /**
   * Technique IDs from src/techniques/registry.ts that are commonly
   * applicable to this task. The technique-selector narrows this list
   * further based on the BACCMFrame's specific state.
   */
  applicableTechniques: readonly string[];

  /**
   * Specific, measurable conditions that confirm the task is DONE.
   * Each criterion should reference a BACCM dimension or artifact state.
   *
   * Example:
   *   'need.rootNeed is defined and validated with at least 2 stakeholders'
   *   'BACCMFrame.need.isNeedValidated = true'
   */
  completionCriteria: readonly string[];

  /**
   * Conditions under which the task escalates instead of completing.
   * Examples: stakeholder conflict, missing access, regulatory block.
   */
  escalationConditions: readonly string[];

  /**
   * Conditions that warrant iterating back from a later task to this one.
   * BABOK analysis is iterative — this is how that's expressed.
   */
  iterationConditions: readonly string[];

  /** Optional: typical effort sizing for planning purposes. */
  estimatedEffort?: 'Small' | 'Medium' | 'Large' | 'XLarge';

  /** Optional: tags for filtering / search in the agent registry. */
  tags?: readonly string[];
}

// ============================================================
// TASK EXECUTION RESULT
// What a task returns when invoked at runtime.
// ============================================================

/**
 * Result of executing a BABOK task. The orchestrator uses this to
 * update the BACCMFrame, persist artifacts, and decide the next step.
 */
export interface TaskExecutionResult {
  taskRef: string;
  status: 'Completed' | 'Escalated' | 'NeedsIteration' | 'Blocked';

  /** Artifacts produced by this run. */
  producedArtifacts: readonly {
    artifactId: string;
    artifactType: ArtifactType;
    baccmDimensionsAddressed: readonly BACCMDimensionKey[];
  }[];

  /** Mutations to apply to the BACCMFrame. Keyed by dimension. */
  baccmFrameUpdates: Partial<
    Record<BACCMDimensionKey, Record<string, unknown>>
  >;

  /** Required when status = 'Escalated' or 'Blocked'. */
  reasonForNonCompletion?: string;

  /** Required when status = 'NeedsIteration' — which earlier task to re-run. */
  iterateBackToTaskRef?: string;

  /** Optional human-readable summary of what the task did. */
  executionSummary?: string;

  /** ISO-8601 timestamp. */
  completedAt: string;
}

// ============================================================
// PLANNED TASK (used by execution-planner)
// ============================================================

/**
 * A task entry in an execution plan, including the techniques the
 * planner selected to use for it.
 */
export interface PlannedTask {
  taskRef: string;
  knowledgeArea: KnowledgeArea;
  name: string;
  baccmDimensionsServed: readonly BACCMDimensionKey[];
  /** Other PlannedTask refs that must complete first. */
  dependsOn: readonly string[];
  selectedTechniques: readonly SelectedTechnique[];
  expectedArtifacts: readonly ArtifactType[];
  completionCriteria: readonly string[];
  escalationConditions: readonly string[];
}

/**
 * A technique selection record. The full BABOKTechnique interface
 * lives in babok-technique-contract.ts.
 */
export interface SelectedTechnique {
  techniqueId: string;
  /** WHY this technique was chosen for this task in this BACCM state. */
  justification: string;
  /** Which BACCM dimension this technique primarily clarifies. */
  baccmDimensionAddressed: BACCMDimensionKey;
  /** Reference from the BACCMFrame supporting the selection. */
  applicabilityEvidence: string;
}

// ============================================================
// ITERATION LOOPS — BABOK analysis is iterative, not linear
// ============================================================

export interface IterationLoop {
  /** When to loop back — a predicate over the BACCMFrame. */
  condition: string;
  /** Task ref to loop FROM (typically a later task). */
  fromTask: string;
  /** Task ref to loop TO (typically an earlier task). */
  toTask: string;
  maxIterations: number;
  /** BABOK justification for the loop (which iterative principle warrants it). */
  reason: string;
}
