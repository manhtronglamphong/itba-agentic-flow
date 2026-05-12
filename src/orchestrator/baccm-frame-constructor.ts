/**
 * @file BACCM Frame Constructor — The Mandatory Entry Gate
 *
 * Extracts and populates all 6 BACCM dimensions from raw input.
 *
 * @babok BABOK v3 §2 — BACCM is the foundational ontology
 *
 * --------------------------------------------------------------------------
 * SEMANTIC PRINCIPLE
 * --------------------------------------------------------------------------
 * This is the ONLY entry point to the system. No KA agent, Task, or Technique
 * may execute before a BACCMFrame has been constructed and validated.
 *
 * RULES:
 *   - Parse what is explicitly stated → tier T2 (Contextual)
 *   - Infer what can be reasonably derived → tier T3 (Inferred) with reasoning chain
 *   - Flag what is missing or ambiguous → ClarityLevel = 'Unknown' or 'Ambiguous'
 *   - NEVER assume or fabricate — unknown stays unknown
 *
 * EVIDENCE GROUNDING:
 *   Every field populated must have an Evidence stamp. The grounding policy
 *   (knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md) is enforced
 *   at this layer — the orchestrator rejects frames containing unsourced
 *   populated fields.
 */

import {
  BACCM_DIMENSIONS,
  type BACCMDimensionKey,
  type BACCMFrame,
  type ChangeDimension,
  type ClarityLevel,
  type ContextDimension,
  type Evidence,
  type NeedDimension,
  type SolutionDimension,
  type StakeholderDimension,
  type ValueDimension,
} from '../core/baccm-ontology.js';
import type { Artifact } from '../core/babok-artifact-contract.js';

// ============================================================
// TYPES
// ============================================================

/**
 * Pluggable analyzer that performs the actual semantic parsing.
 * In production this is wired to an LLM-backed analyzer. In tests it
 * can be a deterministic stub.
 */
export interface SemanticAnalyzer {
  /**
   * Given a raw input string and optional prior artifacts, propose
   * dimension populations. Returns a partial frame — the constructor
   * merges these into a base Unknown frame.
   */
  analyze(
    rawInput: string,
    priorArtifacts: readonly Artifact[]
  ): Promise<SemanticAnalysisResult>;
}

export interface SemanticAnalysisResult {
  change?: Partial<ChangeDimension>;
  need?: Partial<NeedDimension>;
  solution?: Partial<SolutionDimension>;
  stakeholder?: Partial<StakeholderDimension>;
  value?: Partial<ValueDimension>;
  context?: Partial<ContextDimension>;
}

// ============================================================
// PREMATURE-SOLUTIONING HEURISTICS
// Fast pattern match BEFORE semantic analysis runs.
// ============================================================

/**
 * Vocabulary that indicates the input is framed as a solution rather
 * than a need. The orchestrator treats matches as premature solutioning
 * and sets solution.isSolutionPresumed = true.
 *
 * Bilingual (English + Vietnamese) since user inputs may be in either.
 */
const SOLUTION_PRESUMPTION_PATTERNS: readonly RegExp[] = [
  // English
  /\bbuild (an?|the) (\w+\s){0,3}(system|feature|module|platform|app|tool)\b/i,
  /\bimplement (an?|the) (\w+\s){0,3}\w+\b/i,
  /\b(create|develop|deploy|launch) (an?|the) (\w+\s){0,3}\w+\b/i,
  /\bwe need (a|an|the|to build|to implement|to deploy)\s+\w+/i,
  /\badd (a|an|the) (\w+\s){0,3}(feature|button|page|module)\b/i,
  // Vietnamese — common BA request framings
  /\b(x[âă]y d[ưự]ng|tri[eể]n khai|t[ạa]o|ph[áa]t tri[eể]n|c[àa]i đ[ặa]t|build)\s+\w+/i,
  /\bth[êe]m\s+(t[íi]nh n[ăa]ng|m[ôo]dule|m[àa]n h[ìi]nh)\b/i,
  /\bl[àa]m\s+(m[ôo]t|m[ơo]t)?\s*(t[íi]nh n[ăa]ng|h[ệe] th[oố]ng|app|ng đ[ăa]ng nh[ậa]p)\b/i,
];

/**
 * Detect whether the raw input frames the request as a solution.
 * Pure synchronous check — runs before semantic analyzer.
 */
export function detectPrematureSolutioning(rawInput: string): {
  isPresumed: boolean;
  matchedPattern?: string;
} {
  for (const pattern of SOLUTION_PRESUMPTION_PATTERNS) {
    if (pattern.test(rawInput)) {
      return { isPresumed: true, matchedPattern: pattern.source };
    }
  }
  return { isPresumed: false };
}

// ============================================================
// UNKNOWN FRAME FACTORY
// Produces a baseline frame where all dimensions = 'Unknown'.
// The analyzer's job is to upgrade dimensions from 'Unknown' upward.
// ============================================================

const T2_FROM_INPUT = (quote: string): Evidence => ({
  tier: 'T2',
  source: 'request.incoming_request',
  quote,
});

/**
 * Create an empty BACCMFrame keyed to a raw input. All dimensions
 * start as 'Unknown' with empty evidence arrays.
 */
export function createUnknownFrame(rawInput: string, frameId: string): BACCMFrame {
  return {
    frameId,
    createdAt: new Date(),
    inputSummary: truncate(rawInput, 280),

    change: {
      description: null,
      type: null,
      trigger: null,
      impactScope: null,
      isChangeForced: null,
      clarity: 'Unknown',
      evidence: [],
    },

    need: {
      statedNeed: null,
      rootNeed: null,
      isNeedValidated: false,
      needType: null,
      urgency: null,
      clarity: 'Unknown',
      evidence: [],
    },

    solution: {
      solutionSpace: null,
      isSolutionPresumed: false,
      isCurrentSolutionAssessed: false,
      constraints: [],
      alternatives: [],
      clarity: 'Unknown',
      evidence: [],
    },

    stakeholder: {
      identified: [],
      missingStakeholders: [],
      hasConflictingInterests: false,
      decisionAuthority: null,
      mostImpacted: [],
      clarity: 'Unknown',
      evidence: [],
    },

    value: {
      expectedValue: null,
      valueType: null,
      measurableKPIs: [],
      valuePerStakeholder: new Map<string, string>(),
      valueRisks: [],
      clarity: 'Unknown',
      evidence: [],
    },

    context: {
      organizationalContext: null,
      deliveryModel: null,
      perspective: null,
      regulatoryConstraints: [],
      technicalConstraints: [],
      culturalFactors: [],
      externalForces: [],
      clarity: 'Unknown',
      evidence: [],
    },
  };
}

// ============================================================
// FRAME MERGE
// Apply a SemanticAnalysisResult onto an Unknown frame.
// ============================================================

/**
 * Merge a partial dimension update onto an existing dimension.
 * Properties present in the patch overwrite the base; properties
 * absent leave the base unchanged. Evidence arrays concatenate.
 */
function mergeDimension<D extends { evidence: readonly Evidence[] }>(
  base: D,
  patch: Partial<D> | undefined
): D {
  if (!patch) return base;
  const baseEvidence = base.evidence;
  const patchEvidence = patch.evidence ?? [];
  return {
    ...base,
    ...patch,
    evidence: [...baseEvidence, ...patchEvidence],
  } as D;
}

/**
 * Apply analyzer results to an Unknown frame, returning a new frame.
 */
export function mergeAnalysisIntoFrame(
  base: BACCMFrame,
  analysis: SemanticAnalysisResult
): BACCMFrame {
  return {
    ...base,
    change: mergeDimension(base.change, analysis.change),
    need: mergeDimension(base.need, analysis.need),
    solution: mergeDimension(base.solution, analysis.solution),
    stakeholder: mergeDimension(base.stakeholder, analysis.stakeholder),
    value: mergeDimension(base.value, analysis.value),
    context: mergeDimension(base.context, analysis.context),
  };
}

// ============================================================
// CLARITY DERIVATION
// Given the populated state of a dimension, derive its ClarityLevel.
// ============================================================

/** Count how many of an object's primitive-leaf properties are non-null. */
function nonNullLeafCount(obj: Record<string, unknown>): {
  filled: number;
  total: number;
} {
  let filled = 0;
  let total = 0;
  for (const [key, value] of Object.entries(obj)) {
    if (key === 'clarity' || key === 'evidence') continue;
    total += 1;
    if (Array.isArray(value)) {
      if (value.length > 0) filled += 1;
    } else if (value instanceof Map) {
      if (value.size > 0) filled += 1;
    } else if (value !== null && value !== undefined) {
      filled += 1;
    }
  }
  return { filled, total };
}

export function deriveClarity(
  dim: Record<string, unknown>,
  hasContradictions = false
): ClarityLevel {
  if (hasContradictions) return 'Ambiguous';
  const { filled, total } = nonNullLeafCount(dim);
  if (total === 0) return 'Unknown';
  const ratio = filled / total;
  if (ratio >= 0.75) return 'Clear';
  if (ratio >= 0.25) return 'Partial';
  if (ratio > 0) return 'Partial';
  return 'Unknown';
}

/**
 * Auto-derive clarity for every dimension based on field population.
 * Existing clarity values can override if the analyzer set them explicitly.
 */
export function autoDeriveAllClarity(frame: BACCMFrame): BACCMFrame {
  return {
    ...frame,
    change: { ...frame.change, clarity: frame.change.clarity === 'Unknown' ? deriveClarity(frame.change as unknown as Record<string, unknown>) : frame.change.clarity },
    need: { ...frame.need, clarity: frame.need.clarity === 'Unknown' ? deriveClarity(frame.need as unknown as Record<string, unknown>) : frame.need.clarity },
    solution: { ...frame.solution, clarity: frame.solution.clarity === 'Unknown' ? deriveClarity(frame.solution as unknown as Record<string, unknown>) : frame.solution.clarity },
    stakeholder: { ...frame.stakeholder, clarity: frame.stakeholder.clarity === 'Unknown' ? deriveClarity(frame.stakeholder as unknown as Record<string, unknown>) : frame.stakeholder.clarity },
    value: { ...frame.value, clarity: frame.value.clarity === 'Unknown' ? deriveClarity(frame.value as unknown as Record<string, unknown>) : frame.value.clarity },
    context: { ...frame.context, clarity: frame.context.clarity === 'Unknown' ? deriveClarity(frame.context as unknown as Record<string, unknown>) : frame.context.clarity },
  };
}

// ============================================================
// CONSTRUCTOR CLASS
// Main API consumed by the reasoning engine.
// ============================================================

export interface BACCMFrameConstructorOptions {
  /** Semantic analyzer that populates dimensions. Required at runtime. */
  analyzer: SemanticAnalyzer;
  /** Frame ID generator (defaults to crypto.randomUUID-style fallback). */
  idGenerator?: () => string;
}

export class BACCMFrameConstructor {
  private readonly analyzer: SemanticAnalyzer;
  private readonly idGenerator: () => string;

  constructor(options: BACCMFrameConstructorOptions) {
    this.analyzer = options.analyzer;
    this.idGenerator = options.idGenerator ?? defaultIdGenerator;
  }

  /**
   * Build a BACCMFrame from raw input.
   *
   * Pipeline:
   *   1. Create Unknown frame (all dimensions blank)
   *   2. Run premature-solutioning heuristic → set solution.isSolutionPresumed
   *   3. Invoke semantic analyzer to populate dimensions
   *   4. Auto-derive clarity for any dimension the analyzer left as Unknown
   *   5. Re-check solution presumption after analysis (analyzer may override)
   */
  async construct(
    rawInput: string,
    priorArtifacts: readonly Artifact[] = []
  ): Promise<BACCMFrame> {
    const frameId = this.idGenerator();
    const base = createUnknownFrame(rawInput, frameId);

    // Step 1: heuristic presumption detection
    const presumption = detectPrematureSolutioning(rawInput);
    const baseWithPresumption: BACCMFrame = presumption.isPresumed
      ? {
          ...base,
          solution: {
            ...base.solution,
            isSolutionPresumed: true,
            evidence: [
              {
                tier: 'T3',
                source: 'baccm-frame-constructor heuristic',
                reasoningChain: [
                  `Pattern match against SOLUTION_PRESUMPTION_PATTERNS: ${presumption.matchedPattern}`,
                  'Input is framed as solution proposal, not need statement',
                ],
                confidence: 'MEDIUM',
                promotedToElicitation: true,
                elicitationQuestion:
                  'Why is this the right solution? What underlying problem or opportunity does it address?',
              },
            ],
          },
        }
      : base;

    // Step 2: semantic analysis (LLM-backed in production)
    const analysis = await this.analyzer.analyze(rawInput, priorArtifacts);

    // Step 3: merge analysis
    const merged = mergeAnalysisIntoFrame(baseWithPresumption, analysis);

    // Step 4: also stamp the raw input as T2 evidence on Need (statedNeed default)
    const withInputEvidence: BACCMFrame = {
      ...merged,
      need: {
        ...merged.need,
        statedNeed: merged.need.statedNeed ?? truncate(rawInput, 280),
        evidence: [...merged.need.evidence, T2_FROM_INPUT(truncate(rawInput, 280))],
      },
    };

    // Step 5: auto-derive clarity for dims left Unknown
    return autoDeriveAllClarity(withInputEvidence);
  }
}

// ============================================================
// UTILITIES
// ============================================================

function truncate(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.slice(0, max - 1) + '…';
}

function defaultIdGenerator(): string {
  // Use globalThis.crypto if present; fallback to time+random
  const cryptoApi = (
    globalThis as unknown as { crypto?: { randomUUID?: () => string } }
  ).crypto;
  if (cryptoApi?.randomUUID) {
    return `baccm-${cryptoApi.randomUUID()}`;
  }
  return `baccm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// ============================================================
// EXPORTS FOR TESTING / VALIDATOR USE
// ============================================================

export const BACCM_DIMENSION_KEYS: readonly BACCMDimensionKey[] = BACCM_DIMENSIONS;
