/**
 * @file Execution Planner
 *
 * Generates an adaptive execution plan from a validated BACCMFrame.
 * Every task references the BACCM dimension it serves; the plan is
 * derived dynamically — never hard-coded.
 *
 * @babok BABOK v3 — multi-chapter (each task references its KA chapter)
 *
 * --------------------------------------------------------------------------
 * SEMANTIC PRINCIPLE
 * --------------------------------------------------------------------------
 * Plans are DAGs, not sequences. Tasks may run concurrently when their
 * BACCM dimension dependencies allow. Plans include iteration loops —
 * BABOK analysis is iterative, not linear.
 *
 * Plan completion criterion: BACCMCompleteness reports canProceed = true
 * for the final task set AND all clarifications are resolved.
 */

import type {
  BACCMCompleteness,
  BACCMFrame,
  KnowledgeArea,
} from '../core/baccm-ontology.js';
import type {
  BABOKTask,
  IterationLoop,
  PlannedTask,
  SelectedTechnique,
} from '../core/babok-task-contract.js';
import type {
  BABOKTechnique,
  TechniqueRegistryEntry,
} from '../core/babok-technique-contract.js';

// ============================================================
// TYPES
// ============================================================

export interface ExecutionPlan {
  planId: string;
  baccmFrame: BACCMFrame;
  tasks: readonly PlannedTask[];
  /** BABOK analysis is iterative, not linear — loops are explicit. */
  iterationLoops: readonly IterationLoop[];
  /** Plan is DONE when BACCM frame is fully Clear. */
  exitCriteria: BACCMCompleteness;
  totalEstimatedEffort: string;
  /** Auditable reasoning chain for the plan composition. */
  planningReasoning: readonly string[];
}

/**
 * A task registry entry — wraps a BABOKTask with its applicability check.
 * Implementations are provided by Phase 3 (KA agents).
 */
export interface TaskRegistryEntry {
  task: BABOKTask;
  /** Returns true if the task is applicable to the given frame. */
  isApplicable: (frame: BACCMFrame) => boolean;
}

export interface ExecutionPlannerOptions {
  taskRegistry: readonly TaskRegistryEntry[];
  techniqueRegistry: readonly TechniqueRegistryEntry[];
  /** Optional plan ID generator. */
  idGenerator?: () => string;
}

// ============================================================
// CONDITION PREDICATE EVALUATION
// Each task declares `triggerConditions` and `preconditions` as
// human-readable strings. The planner needs to evaluate them
// against the BACCMFrame. In production this is a DSL evaluator;
// here we expose a simple predicate-table approach that the task
// registry can plug into.
// ============================================================

export type ConditionPredicate = (frame: BACCMFrame) => boolean;

export interface ConditionEvaluator {
  /** Evaluate a string condition against the frame. */
  evaluate(condition: string, frame: BACCMFrame): boolean;
}

/**
 * Built-in evaluator that recognizes a small set of canonical predicates.
 * Tasks should phrase their conditions to match one of these — extending
 * the table is preferable to inventing new condition strings.
 */
export class DefaultConditionEvaluator implements ConditionEvaluator {
  private readonly predicates: ReadonlyMap<string, ConditionPredicate>;

  constructor(extras: ReadonlyMap<string, ConditionPredicate> = new Map()) {
    const builtin = new Map<string, ConditionPredicate>([
      ['need.isNeedValidated = false', (f) => !f.need.isNeedValidated],
      ['need.isNeedValidated = true', (f) => f.need.isNeedValidated],
      ['need.rootNeed = null', (f) => f.need.rootNeed === null],
      ['need.rootNeed != null', (f) => f.need.rootNeed !== null],
      ['context.clarity != Clear', (f) => f.context.clarity !== 'Clear'],
      ['context.deliveryModel = null', (f) => f.context.deliveryModel === null],
      ['solution.isSolutionPresumed = true', (f) => f.solution.isSolutionPresumed],
      ['solution.isSolutionPresumed = false', (f) => !f.solution.isSolutionPresumed],
      ['solution.isCurrentSolutionAssessed = false', (f) => !f.solution.isCurrentSolutionAssessed],
      ['solution.isCurrentSolutionAssessed = true', (f) => f.solution.isCurrentSolutionAssessed],
      ['change.type = null', (f) => f.change.type === null],
      ['change.impactScope = null', (f) => f.change.impactScope === null],
      ['value.measurableKPIs.length = 0', (f) => f.value.measurableKPIs.length === 0],
      ['value.measurableKPIs.length > 0', (f) => f.value.measurableKPIs.length > 0],
      ['stakeholder.identified.length = 0', (f) => f.stakeholder.identified.length === 0],
      ['stakeholder.missingStakeholders.length > 0', (f) => f.stakeholder.missingStakeholders.length > 0],
      ['stakeholder.hasConflictingInterests = true', (f) => f.stakeholder.hasConflictingInterests],
    ]);
    const merged = new Map<string, ConditionPredicate>([...builtin, ...extras]);
    this.predicates = merged;
  }

  evaluate(condition: string, frame: BACCMFrame): boolean {
    const trimmed = condition.trim();
    const pred = this.predicates.get(trimmed);
    if (pred) return pred(frame);
    // Unknown condition: conservatively return false so the task is not
    // erroneously triggered. The orchestrator should log this.
    return false;
  }
}

// ============================================================
// EXECUTION PLANNER
// ============================================================

export class ExecutionPlanner {
  private readonly taskRegistry: readonly TaskRegistryEntry[];
  private readonly techniqueRegistry: readonly TechniqueRegistryEntry[];
  private readonly conditionEvaluator: ConditionEvaluator;
  private readonly idGenerator: () => string;

  constructor(options: ExecutionPlannerOptions) {
    this.taskRegistry = options.taskRegistry;
    this.techniqueRegistry = options.techniqueRegistry;
    this.conditionEvaluator = new DefaultConditionEvaluator();
    this.idGenerator = options.idGenerator ?? defaultIdGenerator;
  }

  /**
   * Generate an execution plan from a validated BACCMFrame.
   */
  plan(frame: BACCMFrame, completeness: BACCMCompleteness): ExecutionPlan {
    const reasoning: string[] = [
      `Plan derived from BACCMFrame ${frame.frameId}`,
      `Overall completeness: ${completeness.overallScore}%`,
      `Recommended starting KA: ${completeness.recommendedKnowledgeArea}`,
      completeness.reasoning,
    ];

    // 1. Find applicable tasks based on triggerConditions
    const applicableTasks = this.findApplicableTasks(frame);
    reasoning.push(`Applicable tasks identified: ${applicableTasks.length}`);

    // 2. Prioritize by KA recommendation, then by BACCM blocking dimension
    const orderedTasks = this.prioritize(
      applicableTasks,
      completeness.recommendedKnowledgeArea,
      completeness
    );

    // 3. Convert to PlannedTask with selected techniques
    const planned: PlannedTask[] = orderedTasks.map((task) =>
      this.toPlannedTask(task, frame)
    );

    // 4. Build dependency graph
    const withDependencies = this.injectDependencies(planned);

    // 5. Define iteration loops based on common BABOK patterns
    const iterationLoops = this.defineIterationLoops(withDependencies);

    // 6. Estimate effort
    const totalEstimatedEffort = this.estimateEffort(withDependencies);

    return {
      planId: this.idGenerator(),
      baccmFrame: frame,
      tasks: withDependencies,
      iterationLoops,
      exitCriteria: completeness,
      totalEstimatedEffort,
      planningReasoning: reasoning,
    };
  }

  private findApplicableTasks(frame: BACCMFrame): BABOKTask[] {
    const out: BABOKTask[] = [];
    for (const entry of this.taskRegistry) {
      const registryApplicable = entry.isApplicable(frame);
      const triggerMatches = entry.task.triggerConditions.some((cond) =>
        this.conditionEvaluator.evaluate(cond, frame)
      );
      if (registryApplicable && (triggerMatches || entry.task.triggerConditions.length === 0)) {
        out.push(entry.task);
      }
    }
    return out;
  }

  private prioritize(
    tasks: readonly BABOKTask[],
    recommendedKA: KnowledgeArea,
    completeness: BACCMCompleteness
  ): BABOKTask[] {
    // Ordering rules:
    //   1) Tasks in recommended KA come first
    //   2) Then tasks that clarify Unknown dimensions
    //   3) Then by knowledgeArea sequence: BAPM → SA → E&C → RADD → RLCM → SE
    const kaOrder: KnowledgeArea[] = [
      'BusinessAnalysisPlanningAndMonitoring',
      'StrategyAnalysis',
      'ElicitationAndCollaboration',
      'RequirementsAnalysisAndDesignDefinition',
      'RequirementsLifeCycleManagement',
      'SolutionEvaluation',
    ];

    const unknownDims = new Set(completeness.unknownDimensions);

    return [...tasks].sort((a, b) => {
      // 1) recommended KA first
      const aIsRecommended = a.knowledgeArea === recommendedKA ? 0 : 1;
      const bIsRecommended = b.knowledgeArea === recommendedKA ? 0 : 1;
      if (aIsRecommended !== bIsRecommended) return aIsRecommended - bIsRecommended;

      // 2) tasks that serve unknown dimensions first
      const aServesUnknown = a.baccmDimensionsServed.some((d) => unknownDims.has(d))
        ? 0
        : 1;
      const bServesUnknown = b.baccmDimensionsServed.some((d) => unknownDims.has(d))
        ? 0
        : 1;
      if (aServesUnknown !== bServesUnknown) return aServesUnknown - bServesUnknown;

      // 3) by KA sequence
      return kaOrder.indexOf(a.knowledgeArea) - kaOrder.indexOf(b.knowledgeArea);
    });
  }

  private toPlannedTask(task: BABOKTask, frame: BACCMFrame): PlannedTask {
    const selected = this.selectTechniques(task, frame);
    return {
      taskRef: task.taskRef,
      knowledgeArea: task.knowledgeArea,
      name: task.name,
      baccmDimensionsServed: task.baccmDimensionsServed,
      dependsOn: [],
      selectedTechniques: selected,
      expectedArtifacts: task.outputs.map((o) => o.artifact),
      completionCriteria: task.completionCriteria,
      escalationConditions: task.escalationConditions,
    };
  }

  /**
   * Select techniques for a task based on applicabilityScore.
   * Returns top-N (default 3) ranked techniques.
   */
  private selectTechniques(
    task: BABOKTask,
    frame: BACCMFrame,
    topN = 3
  ): readonly SelectedTechnique[] {
    const candidates: { tech: BABOKTechnique; score: number }[] = [];

    for (const entry of this.techniqueRegistry) {
      if (!task.applicableTechniques.includes(entry.techniqueId)) continue;

      const tech = entry.module;
      // Check baccmConditions
      const conditionsMet = tech.applicableWhen.baccmConditions.every((c) =>
        this.conditionEvaluator.evaluate(c, frame)
      );
      // Check notApplicableWhen
      const disqualified = tech.applicableWhen.notApplicableWhen.some((c) =>
        this.conditionEvaluator.evaluate(c, frame)
      );
      if (disqualified) continue;
      // If no conditions specified, technique is broadly applicable
      const broadlyApplicable = tech.applicableWhen.baccmConditions.length === 0;
      if (!conditionsMet && !broadlyApplicable) continue;

      // Check delivery model fit
      const deliveryModel = frame.context.deliveryModel;
      if (deliveryModel) {
        const inapplicable = tech.applicableWhen.inapplicableDeliveryModels?.includes(deliveryModel);
        if (inapplicable) continue;
      }

      candidates.push({ tech, score: tech.applicabilityScore(frame) });
    }

    candidates.sort((a, b) => b.score - a.score);

    return candidates.slice(0, topN).map(({ tech }) => ({
      techniqueId: tech.techniqueId,
      justification: tech.generateJustification(frame),
      baccmDimensionAddressed: tech.primaryBACCMDimension,
      applicabilityEvidence: `Applicability score: ${tech.applicabilityScore(frame).toFixed(0)}/100; matches task ${task.taskRef}.`,
    }));
  }

  /**
   * Inject task dependencies based on each task's `preconditions` and
   * other tasks' completion criteria. Simple heuristic: if task A's
   * precondition matches task B's completion criteria via dimension overlap,
   * A depends on B.
   */
  private injectDependencies(tasks: readonly PlannedTask[]): readonly PlannedTask[] {
    return tasks.map((task) => {
      const deps: string[] = [];
      for (const other of tasks) {
        if (other.taskRef === task.taskRef) continue;
        // If other.knowledgeArea is BAPM and current is anything else → likely depends
        if (
          other.knowledgeArea === 'BusinessAnalysisPlanningAndMonitoring' &&
          task.knowledgeArea !== 'BusinessAnalysisPlanningAndMonitoring'
        ) {
          deps.push(other.taskRef);
        }
        // If both share a dimension and other comes from SA, downstream KAs depend on SA
        if (
          other.knowledgeArea === 'StrategyAnalysis' &&
          task.knowledgeArea !== 'StrategyAnalysis' &&
          task.knowledgeArea !== 'BusinessAnalysisPlanningAndMonitoring' &&
          task.knowledgeArea !== 'ElicitationAndCollaboration' &&
          other.baccmDimensionsServed.some((d) => task.baccmDimensionsServed.includes(d))
        ) {
          deps.push(other.taskRef);
        }
      }
      // Deduplicate
      const uniqueDeps = Array.from(new Set(deps));
      return {
        ...task,
        dependsOn: uniqueDeps,
      };
    });
  }

  /**
   * Define common BABOK iteration loops.
   * These are templates — the orchestrator activates them based on runtime state.
   */
  private defineIterationLoops(tasks: readonly PlannedTask[]): readonly IterationLoop[] {
    const loops: IterationLoop[] = [];

    const hasSAAnalyze = tasks.find((t) => t.taskRef === 'SA-6.3.1');
    const hasSAFuture = tasks.find((t) => t.taskRef === 'SA-6.3.2');
    if (hasSAAnalyze && hasSAFuture) {
      loops.push({
        condition: 'Future State definition reveals current state was incomplete',
        fromTask: hasSAFuture.taskRef,
        toTask: hasSAAnalyze.taskRef,
        maxIterations: 2,
        reason: 'BABOK §6.2 — Future state often surfaces gaps in current state understanding',
      });
    }

    const hasEC = tasks.find((t) => t.knowledgeArea === 'ElicitationAndCollaboration');
    if (hasEC && hasSAAnalyze) {
      loops.push({
        condition: 'New stakeholder engagement reveals different current state view',
        fromTask: hasEC.taskRef,
        toTask: hasSAAnalyze.taskRef,
        maxIterations: 3,
        reason: 'BABOK §4 + §6 — Elicitation continuously updates current-state understanding',
      });
    }

    return loops;
  }

  private estimateEffort(tasks: readonly PlannedTask[]): string {
    if (tasks.length === 0) return '0 task units';
    if (tasks.length <= 3) return 'Small (1–2 weeks BA effort)';
    if (tasks.length <= 7) return 'Medium (3–5 weeks BA effort)';
    if (tasks.length <= 15) return 'Large (6–10 weeks BA effort)';
    return 'XLarge (10+ weeks BA effort)';
  }
}

// ============================================================
// UTILITIES
// ============================================================

function defaultIdGenerator(): string {
  return `plan-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
