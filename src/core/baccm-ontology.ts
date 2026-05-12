/**
 * @file BACCM Ontology — The Semantic Foundation of the ITBA Agentic Flow
 *
 * This file is the semantic foundation of the entire system.
 * Everything else in the codebase imports from here.
 *
 * @babok BABOK v3 §2 — Business Analysis Core Concept Model (BACCM)
 *
 * --------------------------------------------------------------------------
 * FUNDAMENTAL DESIGN PRINCIPLE
 * --------------------------------------------------------------------------
 * BACCM is NOT a chapter in BABOK v3.
 * BACCM is the foundational ontology that defines WHY everything else in
 * BABOK exists. Every Knowledge Area, every Task, every Technique in
 * BABOK v3 exists to serve one purpose: to clarify one or more of the
 * 6 BACCM dimensions.
 *
 * The 6 BACCM dimensions are fully interrelated — none exists in isolation:
 *
 *     Change  <->  Need  <->  Solution
 *        ^             ^             ^
 *        |             |             |
 *     Context <-> Stakeholder <-> Value
 *
 * CORE RULE: The orchestrator MUST NOT invoke any Knowledge Area agent,
 * Task agent, or Technique until it has constructed and validated a
 * BACCM Frame for the input. A BACCM Frame with ANY dimension in
 * 'Unknown' state = analysis CANNOT proceed.
 *
 * --------------------------------------------------------------------------
 * EVIDENCE GROUNDING (cross-cutting policy)
 * --------------------------------------------------------------------------
 * Every assertion populated into any BACCM dimension MUST carry either
 * (a) an explicit evidence citation OR (b) an explicit `INFERRED` marker
 * with reasoning chain. See knowledge_base/00_governance/
 * EVIDENCE_GROUNDING_POLICY.md for the full policy.
 */

// ============================================================
// EVIDENCE GROUNDING TYPES
// Cross-cutting — every dimension assertion carries an Evidence stamp.
// See knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md
// ============================================================

/**
 * Evidence tier for any assertion produced by this system.
 * - T1: Authoritative (BABOK, laws, knowledge_base files)
 * - T2: Contextual (upstream artifacts, user input, request body)
 * - T3: Inferred (reasoned hypothesis; must include reasoning chain)
 */
export type EvidenceTier = 'T1' | 'T2' | 'T3';

/**
 * Confidence level for INFERRED (T3) assertions.
 * - HIGH: logical necessity given cited inputs
 * - MEDIUM: reasoned hypothesis defensible from context
 * - LOW: guess that needs human confirmation; MUST be elicited before baseline lock
 */
export type Confidence = 'HIGH' | 'MEDIUM' | 'LOW';

/**
 * A single piece of evidence backing an assertion.
 * Every factual claim emitted by the system must carry one of these.
 */
export interface Evidence {
  tier: EvidenceTier;
  /** Citation string. For T1: knowledge_base path or §section. For T2: upstream artifact ref. For T3: 'INFERRED'. */
  source: string;
  /** Required when tier = T3 — sequential premises leading to the inference. */
  reasoningChain?: readonly string[];
  /** Required when tier = T3. */
  confidence?: Confidence;
  /** If true, this assertion must appear in clarity_flags.requires_elicitation. */
  promotedToElicitation?: boolean;
  /** Optional explicit elicitation question (used when promotedToElicitation = true). */
  elicitationQuestion?: string;
  /** Optional verbatim quote from the source supporting the claim. */
  quote?: string;
  /** Optional ISO-8601 timestamp when the source was last verified. */
  retrievedAt?: string;
}

// ============================================================
// BACCM CORE TYPES
// The 6 dimensions that ALL BABOK reasoning is built upon.
// @babok BABOK v3 §2 — Business Analysis Core Concept Model
// ============================================================

/**
 * Clarity state of a BACCM dimension.
 * - Clear: dimension is fully populated with evidence-grounded content
 * - Partial: some attributes filled, but key gaps remain
 * - Ambiguous: contradictory or vague information from inputs
 * - Unknown: dimension has not been addressed at all
 *
 * BLOCKING RULE: If any dimension = 'Unknown', BACCMCompleteness.canProceed = false.
 */
export type ClarityLevel = 'Clear' | 'Partial' | 'Ambiguous' | 'Unknown';

// --------------------------------------------------------------------------
// DIMENSION 1: CHANGE
// The act of transformation in response to a need.
// @babok BABOK v3 §2.2
// --------------------------------------------------------------------------
export interface ChangeDimension {
  description: string | null;
  type: 'Strategic' | 'Tactical' | 'Operational' | 'Regulatory' | null;
  /** What initiated this change? (event, decision, regulation, market shift) */
  trigger: string | null;
  impactScope:
    | 'Enterprise'
    | 'Domain'
    | 'Product'
    | 'Process'
    | 'System'
    | null;
  /** Regulatory/market = forced. Proactive = strategic choice. */
  isChangeForced: boolean | null;
  clarity: ClarityLevel;
  /** Evidence backing the populated fields. */
  evidence: readonly Evidence[];
}

// --------------------------------------------------------------------------
// DIMENSION 2: NEED
// The problem or opportunity the change is intended to address.
// @babok BABOK v3 §2.3
// --------------------------------------------------------------------------
export interface NeedDimension {
  /** What stakeholder said they need (may be a solution disguised as a need). */
  statedNeed: string | null;
  /** The actual underlying need surfaced by Root Cause Analysis (may differ from statedNeed). */
  rootNeed: string | null;
  /** Or is it still a stakeholder assumption? */
  isNeedValidated: boolean;
  needType: 'Problem' | 'Opportunity' | 'Compliance' | 'Performance' | null;
  urgency: 'Critical' | 'High' | 'Medium' | 'Low' | null;
  clarity: ClarityLevel;
  evidence: readonly Evidence[];
}

// --------------------------------------------------------------------------
// DIMENSION 3: SOLUTION
// The specific approach that satisfies needs in context.
// CRITICAL: Must remain null until Need and Context are sufficiently clear.
// @babok BABOK v3 §2.4
// --------------------------------------------------------------------------
export interface SolutionDimension {
  /** The current best understanding of solution space. null = correct if need unclear. */
  solutionSpace: string | null;
  /**
   * true = premature solutioning detected — the input arrived as a solution proposal.
   * The orchestrator MUST capture this as Assumption (not Requirement) and
   * redirect to ElicitationAndCollaboration to surface actual Need.
   */
  isSolutionPresumed: boolean;
  /** Has AS-IS been analyzed? */
  isCurrentSolutionAssessed: boolean;
  /** Non-negotiable limitations on solution (regulatory, technical, financial). */
  constraints: readonly string[];
  /** Other solution options considered. */
  alternatives: readonly string[];
  clarity: ClarityLevel;
  evidence: readonly Evidence[];
}

// --------------------------------------------------------------------------
// DIMENSION 4: STAKEHOLDER
// Groups/individuals with a relationship to change, need, or solution.
// @babok BABOK v3 §2.5
// --------------------------------------------------------------------------
export interface StakeholderProfile {
  role: string;
  name?: string;
  influence: 'High' | 'Medium' | 'Low';
  interest: 'High' | 'Medium' | 'Low';
  attitude:
    | 'Champion'
    | 'Supporter'
    | 'Neutral'
    | 'Resistor'
    | 'Blocker'
    | 'Unknown';
  /** Has this stakeholder's specific need been articulated? */
  needsDefined: boolean;
  evidence: readonly Evidence[];
}

export interface StakeholderDimension {
  identified: readonly StakeholderProfile[];
  /** Who has not been engaged yet? */
  missingStakeholders: readonly string[];
  hasConflictingInterests: boolean;
  /** Who can approve change? (Decision authority for gate sign-off.) */
  decisionAuthority: string | null;
  /** Roles most impacted by the change. */
  mostImpacted: readonly string[];
  clarity: ClarityLevel;
  evidence: readonly Evidence[];
}

// --------------------------------------------------------------------------
// DIMENSION 5: VALUE
// The worth, importance, or usefulness of something to a stakeholder.
// CRITICAL: Value is always relative to a stakeholder — it is NOT absolute.
// @babok BABOK v3 §2.6
// --------------------------------------------------------------------------
export interface KPIDefinition {
  metric: string;
  baseline: string | null;
  target: string | null;
  measurementMethod: string | null;
  timeframe: string | null;
  evidence: readonly Evidence[];
}

export interface ValueDimension {
  expectedValue: string | null;
  valueType:
    | 'Financial'
    | 'Operational'
    | 'Strategic'
    | 'Regulatory'
    | 'Customer'
    | null;
  /** Empty array = value not yet defined → SA must define KPI framework first. */
  measurableKPIs: readonly KPIDefinition[];
  /** Value differs per stakeholder group — Map from role → value statement. */
  valuePerStakeholder: ReadonlyMap<string, string>;
  /** Risks that could erode value. */
  valueRisks: readonly string[];
  clarity: ClarityLevel;
  evidence: readonly Evidence[];
}

// --------------------------------------------------------------------------
// DIMENSION 6: CONTEXT
// Circumstances that influence, are influenced by, and explain the change.
// @babok BABOK v3 §2.7
// --------------------------------------------------------------------------

/**
 * BABOK v3 Chapter 10 — Perspectives adapt terminology and artifacts.
 * Selection drives artifact format and stakeholder vocabulary.
 */
export type BABOKPerspective =
  | 'Agile'
  | 'BusinessIntelligence'
  | 'InformationTechnology'
  | 'BusinessArchitecture'
  | 'BusinessProcessManagement';

/**
 * Delivery model used by the team executing the change.
 * Drives cadence, deliverable formality, and review ritual.
 */
export type DeliveryModel =
  | 'Agile'
  | 'Scrum'
  | 'Kanban'
  | 'SAFe'
  | 'Waterfall'
  | 'Hybrid'
  | 'ProductOperatingModel'
  | 'DualTrack';

export interface ContextDimension {
  organizationalContext: string | null;
  deliveryModel: DeliveryModel | null;
  /** BABOK Ch.10 perspective — determines artifact format and terminology. */
  perspective: BABOKPerspective | null;
  regulatoryConstraints: readonly string[];
  technicalConstraints: readonly string[];
  culturalFactors: readonly string[];
  /** Market, competition, economy, geopolitics. */
  externalForces: readonly string[];
  clarity: ClarityLevel;
  evidence: readonly Evidence[];
}

// ============================================================
// BACCM FRAME — The mandatory entry gate for ALL analysis
// No KA agent, Task, or Technique may be invoked without this.
// ============================================================

export interface BACCMFrame {
  frameId: string;
  createdAt: Date;
  /** What the raw input was — preserved for traceability. */
  inputSummary: string;
  change: ChangeDimension;
  need: NeedDimension;
  solution: SolutionDimension;
  stakeholder: StakeholderDimension;
  value: ValueDimension;
  context: ContextDimension;
}

// ============================================================
// BACCM COMPLETENESS — Controls whether analysis can proceed
// ============================================================

export interface ClarificationRequest {
  /** Which BACCM dimension is unclear. */
  dimension: keyof Omit<BACCMFrame, 'frameId' | 'createdAt' | 'inputSummary'>;
  /** Specific question to resolve the gap. */
  question: string;
  /** Blocking = cannot proceed without it. */
  priority: 'Blocking' | 'High' | 'Medium';
  /** Which BABOK section justifies asking this question. */
  baBookReference: string;
}

/** Numeric score per dimension. Used by BACCMCompleteness.dimensionScores. */
export type DimensionScores = Record<
  keyof Omit<BACCMFrame, 'frameId' | 'createdAt' | 'inputSummary'>,
  number
>;

/**
 * Recommended Knowledge Area derived from BACCM frame gaps.
 * NEVER hard-coded — always derived in BACCMCompleteness.reasoning.
 */
export type KnowledgeArea =
  | 'BusinessAnalysisPlanningAndMonitoring' // Ch.3
  | 'ElicitationAndCollaboration' // Ch.4
  | 'RequirementsLifeCycleManagement' // Ch.5
  | 'StrategyAnalysis' // Ch.6
  | 'RequirementsAnalysisAndDesignDefinition' // Ch.7
  | 'SolutionEvaluation'; // Ch.8

export interface BACCMCompleteness {
  frame: BACCMFrame;
  /** 0–100% — weighted average across dimensions. */
  overallScore: number;
  dimensionScores: DimensionScores;
  ambiguousDimensions: readonly string[];
  unknownDimensions: readonly string[];
  /** false if ANY dimension = 'Unknown' (BLOCKING). */
  canProceed: boolean;
  clarificationsRequired: readonly ClarificationRequest[];
  /** Derived from frame gaps, NOT hard-coded. */
  recommendedKnowledgeArea: KnowledgeArea;
  /** WHY this KA was recommended — auditable reasoning chain. */
  reasoning: string;
}

// ============================================================
// BA INFORMATION TYPES
// BABOK v3 distinguishes these — orchestrator MUST distinguish them.
// Failure to distinguish = incorrect KA routing.
// @babok BABOK v3 §2.1
// ============================================================
export type BAInformationType =
  | 'BusinessGoal' // What the org wants to achieve long-term
  | 'BusinessObjective' // Measurable, time-bound target tied to a goal
  | 'BusinessNeed' // Gap between current and desired capability state
  | 'StakeholderNeed' // What a specific stakeholder requires
  | 'StakeholderRequest' // What they asked for — MAY differ from actual need
  | 'SolutionIdea' // A proposed approach — NOT a requirement
  | 'FeatureRequest' // Specific capability being requested
  | 'Requirement' // Verifiable condition a solution must satisfy
  | 'Constraint' // Non-negotiable limitation on the solution
  | 'Assumption' // Unverified belief being treated as true
  | 'Risk' // Uncertain event with potential negative impact
  | 'CapabilityGap' // Delta between current and needed organizational capability
  | 'MeasurableOutcome'; // Quantifiable result expected from the change

// ============================================================
// BACCM QUICK ASSESSMENT — Required in every orchestrator response
// This is the audit trail of reasoning. Non-negotiable.
// ============================================================
export interface BACCMQuickAssessment {
  /** One-line summary of what's changing and clarity level. */
  change: string;
  /** One-line summary of validated need and clarity level. */
  need: string;
  /** Current solution understanding or "Premature — withheld". */
  solution: string;
  /** Key stakeholders identified and gaps. */
  stakeholder: string;
  /** Measurable value defined or "KPIs pending — blocking". */
  value: string;
  /** Delivery context and perspective applied. */
  context: string;
  proceedDecision: 'Proceed' | 'Clarify First' | 'Blocked';
  /** Required when proceedDecision is not 'Proceed'. */
  blockingReason?: string;
}

// ============================================================
// TYPE-LEVEL UTILITIES — used by other contract files
// ============================================================

/** A BACCM dimension key — the 6 dimensions usable as discriminator. */
export type BACCMDimensionKey =
  | 'change'
  | 'need'
  | 'solution'
  | 'stakeholder'
  | 'value'
  | 'context';

/** All 6 dimension keys as a readonly tuple — useful for iteration. */
export const BACCM_DIMENSIONS: readonly BACCMDimensionKey[] = [
  'change',
  'need',
  'solution',
  'stakeholder',
  'value',
  'context',
] as const;

/** All 6 Knowledge Area values as a readonly tuple. */
export const KNOWLEDGE_AREAS: readonly KnowledgeArea[] = [
  'BusinessAnalysisPlanningAndMonitoring',
  'ElicitationAndCollaboration',
  'RequirementsLifeCycleManagement',
  'StrategyAnalysis',
  'RequirementsAnalysisAndDesignDefinition',
  'SolutionEvaluation',
] as const;

/** All BABOK perspectives. */
export const BABOK_PERSPECTIVES: readonly BABOKPerspective[] = [
  'Agile',
  'BusinessIntelligence',
  'InformationTechnology',
  'BusinessArchitecture',
  'BusinessProcessManagement',
] as const;
