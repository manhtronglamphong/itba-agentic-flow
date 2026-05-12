/**
 * @file Reasoning Engine — The Orchestrator Entry Point
 *
 * Assembles all Phase 2 components into the single entry point through
 * which every input must pass.
 *
 * @babok BABOK v3 — multi-chapter
 *
 * --------------------------------------------------------------------------
 * MANDATORY PIPELINE
 * --------------------------------------------------------------------------
 * Every input — regardless of source, format, or stated intent — MUST
 * pass through this exact pipeline in this exact order:
 *
 *   STEP 0: BACCM Frame Construction        [BLOCKING GATE]
 *   STEP 1: Underlying Competencies Application
 *   STEP 2: Perspective Adaptation
 *   STEP 3: Dynamic Execution Planning
 *   STEP 4: BACCM Quick Assessment output
 */

import type {
  BACCMCompleteness,
  BACCMFrame,
  BACCMQuickAssessment,
} from '../core/baccm-ontology.js';
import type { Artifact } from '../core/babok-artifact-contract.js';

import {
  BACCMFrameConstructor,
  type SemanticAnalyzer,
} from './baccm-frame-constructor.js';
import { BACCMCompletenessValidator } from './baccm-completeness-validator.js';
import {
  type PerspectiveConfig,
  PerspectiveAdaptation,
} from './perspective-adapter.js';
import {
  UnderlyingCompetencyEngine,
  type UnderlyingCompetencyApplication,
} from './underlying-competency-engine.js';
import {
  ExecutionPlanner,
  type ExecutionPlan,
  type TaskRegistryEntry,
} from './execution-planner.js';
import type { TechniqueRegistryEntry } from '../core/babok-technique-contract.js';

// ============================================================
// REASONING ENGINE RESULT
// ============================================================

export interface ReasoningResult {
  /** The constructed BACCMFrame (mutated through the pipeline). */
  frame: BACCMFrame;
  /** Completeness assessment + KA recommendation. */
  completeness: BACCMCompleteness;
  /** Underlying Competencies application (BABOK Ch.9). */
  competencies: UnderlyingCompetencyApplication;
  /** Perspective config (BABOK Ch.10) — null if perspective not set. */
  perspective: PerspectiveConfig | null;
  /** Execution plan — null if canProceed = false. */
  executionPlan: ExecutionPlan | null;
  /** Mandatory BACCM Quick Assessment block (audit trail). */
  quickAssessment: BACCMQuickAssessment;
  /** ISO-8601 timestamp the reasoning ran. */
  reasonedAt: string;
}

// ============================================================
// ENGINE OPTIONS
// ============================================================

export interface ReasoningEngineOptions {
  analyzer: SemanticAnalyzer;
  taskRegistry: readonly TaskRegistryEntry[];
  techniqueRegistry: readonly TechniqueRegistryEntry[];
  /** Optional frame ID generator. */
  frameIdGenerator?: () => string;
  /** Optional plan ID generator. */
  planIdGenerator?: () => string;
}

// ============================================================
// REASONING ENGINE
// ============================================================

export class ReasoningEngine {
  private readonly frameConstructor: BACCMFrameConstructor;
  private readonly completenessValidator: BACCMCompletenessValidator;
  private readonly competencyEngine: UnderlyingCompetencyEngine;
  private readonly executionPlanner: ExecutionPlanner;

  constructor(options: ReasoningEngineOptions) {
    const frameConstructorOpts: ConstructorParameters<
      typeof BACCMFrameConstructor
    >[0] = options.frameIdGenerator
      ? { analyzer: options.analyzer, idGenerator: options.frameIdGenerator }
      : { analyzer: options.analyzer };
    this.frameConstructor = new BACCMFrameConstructor(frameConstructorOpts);

    this.completenessValidator = new BACCMCompletenessValidator();
    this.competencyEngine = new UnderlyingCompetencyEngine();

    const plannerOpts: ConstructorParameters<typeof ExecutionPlanner>[0] =
      options.planIdGenerator
        ? {
            taskRegistry: options.taskRegistry,
            techniqueRegistry: options.techniqueRegistry,
            idGenerator: options.planIdGenerator,
          }
        : {
            taskRegistry: options.taskRegistry,
            techniqueRegistry: options.techniqueRegistry,
          };
    this.executionPlanner = new ExecutionPlanner(plannerOpts);
  }

  /**
   * Run the full reasoning pipeline against raw input.
   * Returns a structured ReasoningResult with all artifacts.
   */
  async reason(
    rawInput: string,
    priorArtifacts: readonly Artifact[] = []
  ): Promise<ReasoningResult> {
    // STEP 0: BACCM Frame Construction (BLOCKING GATE)
    const frame = await this.frameConstructor.construct(rawInput, priorArtifacts);

    // STEP 0b: Validate completeness
    const completeness = this.completenessValidator.validate(frame);

    // STEP 1: Underlying Competencies (Ch.9)
    const competencies = this.competencyEngine.derive(frame);

    // STEP 2: Perspective Adaptation (Ch.10)
    const perspective =
      frame.context.perspective !== null
        ? PerspectiveAdaptation[frame.context.perspective]
        : null;

    // STEP 3: Dynamic Execution Planning — only if canProceed
    const executionPlan = completeness.canProceed
      ? this.executionPlanner.plan(frame, completeness)
      : null;

    // STEP 4: BACCM Quick Assessment
    const quickAssessment = this.buildQuickAssessment(frame, completeness);

    return {
      frame,
      completeness,
      competencies,
      perspective,
      executionPlan,
      quickAssessment,
      reasonedAt: new Date().toISOString(),
    };
  }

  // ============================================================
  // BACCM QUICK ASSESSMENT BUILDER
  // Generates the mandatory audit-trail block.
  // ============================================================

  private buildQuickAssessment(
    frame: BACCMFrame,
    completeness: BACCMCompleteness
  ): BACCMQuickAssessment {
    const c = frame.change;
    const n = frame.need;
    const s = frame.solution;
    const st = frame.stakeholder;
    const v = frame.value;
    const ctx = frame.context;

    const change = `${c.description ?? '(unknown change)'} — ${c.type ?? 'type:TBD'}, scope:${
      c.impactScope ?? 'TBD'
    } [${c.clarity}]`;

    const need = n.isNeedValidated
      ? `${n.rootNeed ?? n.statedNeed ?? '(unknown need)'} — validated [${n.clarity}]`
      : `${n.statedNeed ?? '(unknown need)'} — UNVALIDATED [${n.clarity}]`;

    const solution = s.isSolutionPresumed
      ? 'Premature — withheld pending need clarification'
      : s.solutionSpace ?? `(deferred — clarity ${s.clarity})`;

    const stakeholder = `${st.identified.length} identified${
      st.missingStakeholders.length > 0
        ? `; ${st.missingStakeholders.length} missing`
        : ''
    } [${st.clarity}]`;

    const value =
      v.measurableKPIs.length === 0
        ? 'KPIs pending — blocking'
        : `${v.measurableKPIs.length} KPI(s) defined [${v.clarity}]`;

    const context = `${ctx.deliveryModel ?? 'deliveryModel:TBD'} / ${
      ctx.perspective ?? 'perspective:TBD'
    } [${ctx.clarity}]`;

    let proceedDecision: 'Proceed' | 'Clarify First' | 'Blocked';
    let blockingReason: string | undefined;
    if (!completeness.canProceed) {
      const blocking = completeness.clarificationsRequired.filter(
        (c2) => c2.priority === 'Blocking'
      );
      if (blocking.length > 0) {
        proceedDecision = 'Blocked';
        blockingReason = `${blocking.length} blocking clarification(s): ${blocking
          .map((b) => b.dimension)
          .join(', ')}`;
      } else {
        proceedDecision = 'Clarify First';
      }
    } else if (completeness.clarificationsRequired.length > 0) {
      proceedDecision = 'Clarify First';
    } else {
      proceedDecision = 'Proceed';
    }

    return blockingReason !== undefined
      ? {
          change,
          need,
          solution,
          stakeholder,
          value,
          context,
          proceedDecision,
          blockingReason,
        }
      : {
          change,
          need,
          solution,
          stakeholder,
          value,
          context,
          proceedDecision,
        };
  }
}

// ============================================================
// CONVENIENCE FACTORY
// ============================================================

/**
 * Convenience factory — wires up a ReasoningEngine with the given registries.
 * Used by the entry-point CLI / API to spin up the orchestrator.
 */
export function createReasoningEngine(
  options: ReasoningEngineOptions
): ReasoningEngine {
  return new ReasoningEngine(options);
}
