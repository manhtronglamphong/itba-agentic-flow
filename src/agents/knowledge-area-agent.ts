/**
 * @file Knowledge Area Agent — base contract for the 6 KA agents
 *
 * Each Knowledge Area agent is a capability domain. Agents may be
 * invoked concurrently, iteratively, or in any order — as determined
 * by the BACCMFrame, never by a hard-coded sequence.
 *
 * @babok BABOK v3 Chapters 3–8
 *
 * --------------------------------------------------------------------------
 * AGENT RESPONSIBILITIES
 * --------------------------------------------------------------------------
 *   1. Expose all BABOK tasks for the KA (mapped to BABOK section refs)
 *   2. Validate input against the BACCMFrame
 *   3. Select techniques based on BACCMCompleteness scores
 *   4. Generate artifacts typed to the Perspective in context
 *   5. Log traceability to BACCM dimensions (not just to requirements)
 *   6. Validate task completion before reporting back to orchestrator
 */

import type {
  BACCMFrame,
  KnowledgeArea,
} from '../core/baccm-ontology.js';
import type {
  BABOKTask,
  PlannedTask,
  TaskExecutionResult,
} from '../core/babok-task-contract.js';
import type { TaskRegistryEntry } from '../orchestrator/execution-planner.js';

// ============================================================
// KNOWLEDGE AREA AGENT INTERFACE
// ============================================================

export interface KnowledgeAreaAgent {
  /** Which BABOK Knowledge Area this agent represents. */
  readonly knowledgeArea: KnowledgeArea;

  /** BABOK chapter reference (e.g., '§3' for BAPM). */
  readonly chapterRef: string;

  /** Human-readable description of the agent's role. */
  readonly description: string;

  /** All BABOK tasks this agent provides. */
  readonly tasks: readonly BABOKTask[];

  /**
   * Return TaskRegistryEntry array for the execution planner.
   * Each entry pairs a task with its frame-level applicability check.
   */
  toTaskRegistryEntries(): readonly TaskRegistryEntry[];

  /**
   * Whether this agent should be invoked given the current frame.
   * Used by the orchestrator to decide which agents to load.
   */
  isInvokable(frame: BACCMFrame): boolean;

  /**
   * Execute a planned task against the current frame.
   * Default implementation: the agent looks up the task and delegates
   * to the task's own execute logic (each task may define one).
   */
  executeTask(
    planned: PlannedTask,
    frame: BACCMFrame
  ): Promise<TaskExecutionResult>;
}

// ============================================================
// BASE AGENT — provides common implementation
// ============================================================

/**
 * Optional per-task execute hook. Tasks that want runtime behavior
 * beyond pure metadata can register an executor via the agent's
 * register* method.
 */
export type TaskExecutor = (
  planned: PlannedTask,
  frame: BACCMFrame
) => Promise<TaskExecutionResult>;

export abstract class BaseKnowledgeAreaAgent implements KnowledgeAreaAgent {
  abstract readonly knowledgeArea: KnowledgeArea;
  abstract readonly chapterRef: string;
  abstract readonly description: string;
  abstract readonly tasks: readonly BABOKTask[];

  /** Optional per-task executors, keyed by taskRef. */
  protected readonly executors: Map<string, TaskExecutor> = new Map();

  toTaskRegistryEntries(): readonly TaskRegistryEntry[] {
    return this.tasks.map((task) => ({
      task,
      isApplicable: (frame: BACCMFrame) => this.isTaskApplicable(task, frame),
    }));
  }

  /**
   * Default invocation check: agent is invokable if any task is applicable.
   */
  isInvokable(frame: BACCMFrame): boolean {
    return this.tasks.some((t) => this.isTaskApplicable(t, frame));
  }

  /**
   * Default task applicability: subclasses can override per KA.
   * The default returns true so the planner can decide via triggerConditions.
   */
  protected isTaskApplicable(_task: BABOKTask, _frame: BACCMFrame): boolean {
    return true;
  }

  async executeTask(
    planned: PlannedTask,
    frame: BACCMFrame
  ): Promise<TaskExecutionResult> {
    const executor = this.executors.get(planned.taskRef);
    if (executor) {
      return executor(planned, frame);
    }
    // Default stub: report a placeholder result. Real execution is
    // wired up in Phase 7 with LLM-backed task runners.
    return {
      taskRef: planned.taskRef,
      status: 'Completed',
      producedArtifacts: planned.expectedArtifacts.map((at) => ({
        artifactId: `${at}-${Date.now().toString(36)}`,
        artifactType: at,
        baccmDimensionsAddressed: planned.baccmDimensionsServed,
      })),
      baccmFrameUpdates: {},
      executionSummary: `[stub] Task ${planned.taskRef} executed with default agent stub. Wire a real executor via registerExecutor() for production use.`,
      completedAt: new Date().toISOString(),
    };
  }

  /** Register a runtime executor for a specific task. */
  registerExecutor(taskRef: string, executor: TaskExecutor): void {
    this.executors.set(taskRef, executor);
  }
}
