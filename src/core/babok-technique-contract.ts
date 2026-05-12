/**
 * @file BABOK Technique Contract
 *
 * Each of the 50 BABOK v3 techniques is implemented as an independent
 * TypeScript module conforming to the BABOKTechnique interface defined here.
 *
 * @babok BABOK v3 Chapter 10 — Techniques
 *
 * --------------------------------------------------------------------------
 * SEMANTIC PRINCIPLE
 * --------------------------------------------------------------------------
 * Techniques are NOT owned by any single Knowledge Area.
 * They are CONTEXT-SENSITIVE TOOLS selected by the orchestrator based on
 * BACCMFrame gaps and task context.
 *
 * The technique-selector evaluates each technique's `applicableWhen`
 * conditions against the current BACCMFrame and selects the
 * highest-scoring techniques per task.
 */

import type {
  BACCMDimensionKey,
  BACCMFrame,
  DeliveryModel,
} from './baccm-ontology.js';

// ============================================================
// TECHNIQUE APPLICABILITY
// Conditions under which a technique is suitable for selection.
// ============================================================

export interface TechniqueApplicability {
  /**
   * Predicates evaluated against the BACCMFrame. All listed conditions
   * must be true for the technique to be considered applicable.
   *
   * Example:
   *   'need.rootNeed = null'
   *   'need.clarity IN [Ambiguous, Partial]'
   */
  baccmConditions: readonly string[];

  /**
   * Numeric range [min, max] of acceptable input uncertainty.
   * Scale: 1 = perfectly clear, 5 = highly ambiguous.
   * A technique applies only when the BACCM state falls in this range.
   */
  uncertaintyRange: readonly [number, number];

  /** Problem patterns where this technique fits well. */
  problemTypes: readonly string[];

  /** Analytical objectives this technique advances. */
  analyticalObjectives: readonly string[];

  /**
   * Conditions that DISQUALIFY this technique even if other criteria match.
   *
   * Example:
   *   'need.isNeedValidated = true AND need.rootNeed != null'
   */
  notApplicableWhen: readonly string[];

  /** Optional: delivery models this technique fits / doesn't fit. */
  applicableDeliveryModels?: readonly DeliveryModel[];
  inapplicableDeliveryModels?: readonly DeliveryModel[];
}

// ============================================================
// BABOK TECHNIQUE INTERFACE
// ============================================================

/**
 * Every technique file in src/techniques/{category}/{technique}.ts MUST
 * export a constant of this type. Categories: elicitation, analysis,
 * strategy, requirements-mgmt, facilitation.
 */
export interface BABOKTechnique {
  /** Kebab-case unique ID, matches the filename (e.g., 'root-cause-analysis'). */
  techniqueId: string;

  /** Human-readable technique name (e.g., 'Root Cause Analysis'). */
  name: string;

  /** BABOK v3 section reference, e.g., '§10.40'. */
  baBookRef: string;

  /** The primary BACCM dimension this technique clarifies. */
  primaryBACCMDimension: BACCMDimensionKey;

  /** Other BACCM dimensions secondarily affected. */
  secondaryBACCMDimensions: readonly BACCMDimensionKey[];

  /** Conditions under which this technique is a valid selection. */
  applicableWhen: TechniqueApplicability;

  /** Output artifact types this technique produces. */
  outputs: readonly string[];

  /** Effort sizing for planning. */
  timeInvestment: 'Low' | 'Medium' | 'High';

  /** Whether the technique inherently requires stakeholder participation. */
  stakeholderCollaborationRequired: boolean;

  /** Preferred mode for running the technique. */
  preferredFacilitationMode:
    | 'Workshop'
    | 'Interview'
    | 'Observation'
    | 'AsyncReview'
    | 'Modeling'
    | 'Survey'
    | 'Calculation';

  /**
   * Generate a context-specific justification for why this technique
   * was selected. The orchestrator surfaces this in the BACCM Quick
   * Assessment so the selection is auditable.
   */
  generateJustification: (frame: BACCMFrame) => string;

  /**
   * Compute an applicability score [0–100] given the current BACCMFrame.
   * Higher = better fit. The technique-selector sorts by this score.
   */
  applicabilityScore: (frame: BACCMFrame) => number;

  /**
   * Execute the technique against the current BACCMFrame and inputs.
   * Returns a TechniqueExecutionResult describing the output artifact
   * and which BACCM dimensions were updated.
   */
  execute?: (input: TechniqueExecutionInput) => Promise<TechniqueExecutionResult>;

  /** Optional: tags for searching/filtering the technique registry. */
  tags?: readonly string[];
}

// ============================================================
// TECHNIQUE EXECUTION
// ============================================================

export interface TechniqueExecutionInput {
  frame: BACCMFrame;
  /** The task that invoked this technique. */
  invokedByTaskRef: string;
  /** Optional additional context (interview notes, document text, etc.). */
  rawInput?: string;
  /** Optional structured inputs (already-collected data). */
  structuredInput?: Record<string, unknown>;
}

export interface TechniqueExecutionResult {
  techniqueId: string;
  /** Status of the technique run. */
  status: 'Completed' | 'Partial' | 'Inconclusive';
  /** Output artifact(s) produced. */
  outputs: readonly {
    artifactType: string;
    /** Inline payload (or path reference if persisted to workspace). */
    content: unknown;
    baccmDimensionsAddressed: readonly BACCMDimensionKey[];
  }[];
  /** Mutations the technique recommends applying to the BACCMFrame. */
  recommendedFrameUpdates: Partial<
    Record<BACCMDimensionKey, Record<string, unknown>>
  >;
  /** Human-readable summary of what the technique surfaced. */
  summary: string;
  /** Required when status != 'Completed'. */
  reasonForIncomplete?: string;
}

// ============================================================
// TECHNIQUE CATEGORY (used by registry organization)
// ============================================================

export type TechniqueCategory =
  | 'elicitation'
  | 'analysis'
  | 'strategy'
  | 'requirements-mgmt'
  | 'facilitation';

/**
 * Lookup record used by the technique registry to map techniqueId → metadata.
 * Implementations live in src/techniques/{category}/{techniqueId}.ts.
 */
export interface TechniqueRegistryEntry {
  techniqueId: string;
  category: TechniqueCategory;
  module: BABOKTechnique;
}
