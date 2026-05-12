/**
 * @file BABOK Artifact Contract
 *
 * Every deliverable produced by the system — BRD, SRS, BPMN, KPI Framework,
 * Stakeholder Map, Risk Matrix, etc. — is a first-class typed Artifact
 * with explicit BACCM dimension mapping.
 *
 * @babok BABOK v3 §2.1 — Underlying Concepts (Artifact role)
 *
 * --------------------------------------------------------------------------
 * SEMANTIC PRINCIPLE
 * --------------------------------------------------------------------------
 * Every artifact must answer: "Which BACCM dimension does this clarify?"
 * Artifacts without BACCM dimension mapping have no traceability and
 * cannot participate in the BACCMTraceabilityEngine. They are rejected
 * at the artifact registry level.
 */

import type {
  BABOKPerspective,
  BACCMDimensionKey,
  Evidence,
} from './baccm-ontology.js';

// ============================================================
// ARTIFACT TYPE CATALOG
// All artifact kinds known to the system.
// New artifact types MUST be added here AND to ArtifactBACCMMapping.
// ============================================================

export type ArtifactType =
  | 'BusinessCase'
  | 'CapabilityMap'
  | 'CurrentStateAssessment' // SA entry artifact
  | 'FutureStateModel'
  | 'StakeholderMap'
  | 'BPMNProcess'
  | 'ContextDiagram'
  | 'UserJourney'
  | 'ProductBacklog'
  | 'DecisionTable'
  | 'KPIFramework' // Value-critical
  | 'RiskMatrix'
  | 'TraceabilityMatrix'
  | 'DataDictionary'
  | 'AcceptanceCriteria'
  | 'SolutionScope'
  | 'ChangePlan'
  | 'CapabilityGapAnalysis'
  | 'BRD'
  | 'SRS'
  | 'BDDScenarios'
  | 'ERDModel'
  | 'StateModel'
  | 'SequenceDiagram'
  | 'UseCase'
  | 'RACIMatrix'
  | 'PowerInterestGrid'
  | 'ElicitationPlan'
  | 'ElicitationNotes'
  | 'MeetingMinutes' // MOM
  | 'BACCMFrameSnapshot'
  | 'BACCMQuickAssessment'
  | 'ExecutionPlan'
  | 'ClarificationLog'
  | 'GroundingViolationLog'
  | 'HandoffPackage'
  | 'AssumptionRegistry'
  | 'ConstraintRegistry'
  | 'GlossaryEntry'
  | 'DataLineage'
  | 'NFRDocument'
  | 'InterfaceSpec'
  | 'CapabilityRequirement'
  | 'ValueStream'
  | 'BusinessMotivationModel'
  | 'ProcessImprovementPlan';

// ============================================================
// ARTIFACT STATUS LIFECYCLE
// ============================================================

export type ArtifactStatus =
  | 'Missing' // Expected by some task but not yet produced
  | 'Draft' // Created but not reviewed
  | 'InReview' // Under stakeholder review
  | 'Baselined' // Approved; treated as immutable unless CR raised
  | 'Superseded'; // Replaced by a newer version

export type ValidationStatus =
  | 'Unverified' // Not checked
  | 'Verified' // Internally consistent (BABOK 7.2 Verify)
  | 'Validated'; // Aligned to business need (BABOK 7.3 Validate)

// ============================================================
// TRACEABILITY RELATIONSHIPS
// BABOK v3 §5.1 Trace Requirements — standard relationship types.
// ============================================================

export type TraceabilityRelationship =
  | 'derives' // Requirement derived from a stakeholder need
  | 'refines' // Requirement refines a higher-level requirement
  | 'traces' // Requirement traces to a business objective
  | 'copies' // Exact copy of another requirement
  | 'satisfies' // Solution component satisfies a requirement
  | 'validates'; // Test validates that requirement is met

export interface BACCMTraceabilityLink {
  /** Source BACCM dimension OR artifact ID. */
  fromDimension: string;
  /** Target BACCM dimension OR artifact ID. */
  toDimension: string;
  relationship: TraceabilityRelationship;
  justification: string;
  /** Task that created this link. */
  createdByTask: string;
  /** ISO-8601 timestamp. */
  createdAt: string;
}

// ============================================================
// ARTIFACT CONTENT (polymorphic — typed per artifact kind)
// ============================================================

/**
 * Discriminated union content for an artifact. Implementations live in
 * src/artifacts/types/{artifact-type}.ts. The discriminator is `kind`
 * which mirrors ArtifactType.
 */
export interface ArtifactContent {
  /** Discriminator — matches the parent Artifact.type field. */
  kind: ArtifactType;
  /** The actual payload — schema depends on `kind`. */
  payload: Record<string, unknown>;
  /** Rendering hint for human-facing exports (markdown, JSON, mermaid, etc.). */
  renderingFormat?:
    | 'markdown'
    | 'json'
    | 'mermaid'
    | 'gherkin'
    | 'csv'
    | 'plantuml';
}

// ============================================================
// ARTIFACT INTERFACE
// ============================================================

export interface Artifact {
  /** Unique ID — typically '{type}-{uuid}' or '{type}-{shortHash}'. */
  id: string;

  type: ArtifactType;

  status: ArtifactStatus;

  /** TaskRef that produced this artifact (e.g., 'SA-6.3.1'). */
  producedByTask: string;

  /** Tasks that consume this artifact downstream. */
  consumedByTasks: readonly string[];

  /**
   * Which BACCM dimensions this artifact clarifies. MANDATORY.
   * An artifact with empty baccmDimensionsAddressed is REJECTED by the
   * artifact registry — it has no traceability.
   */
  baccmDimensionsAddressed: readonly BACCMDimensionKey[];

  /** Outgoing traceability links to other artifacts / dimensions. */
  traceability: readonly BACCMTraceabilityLink[];

  validationStatus: ValidationStatus;

  /** Which BABOK Ch.10 perspective shaped this artifact's format. */
  perspectiveFormat: BABOKPerspective;

  /** The artifact's typed content. */
  content: ArtifactContent;

  /** Evidence backing the assertions in this artifact. */
  evidence: readonly Evidence[];

  /** ISO-8601 timestamps for audit trail. */
  createdAt: string;
  updatedAt: string;

  /** Version number for change tracking. */
  version: number;

  /** Optional human-readable description. */
  description?: string;

  /** Optional path on disk if the artifact is also persisted as a file. */
  filesystemPath?: string;
}

// ============================================================
// ARTIFACT → BACCM DIMENSION MAPPING
// Canonical lookup used by the artifact registry to enforce that
// every artifact type maps to at least one BACCM dimension.
// ============================================================

export const ArtifactBACCMMapping: Record<
  ArtifactType,
  readonly BACCMDimensionKey[]
> = {
  BusinessCase: ['need', 'value', 'change'],
  CapabilityMap: ['change', 'context', 'need'],
  CurrentStateAssessment: ['change', 'need', 'context'],
  FutureStateModel: ['change', 'solution', 'value'],
  StakeholderMap: ['stakeholder'],
  BPMNProcess: ['change', 'context', 'solution'],
  ContextDiagram: ['context', 'stakeholder'],
  UserJourney: ['stakeholder', 'need', 'value'],
  ProductBacklog: ['solution', 'need', 'value'],
  DecisionTable: ['solution', 'context'],
  KPIFramework: ['value'],
  RiskMatrix: ['change', 'value'],
  TraceabilityMatrix: ['need', 'solution', 'value'],
  DataDictionary: ['solution', 'context'],
  AcceptanceCriteria: ['solution', 'value'],
  SolutionScope: ['change', 'solution', 'context'],
  ChangePlan: ['change', 'stakeholder'],
  CapabilityGapAnalysis: ['need', 'change'],
  BRD: ['need', 'value', 'change', 'context'],
  SRS: ['solution', 'context'],
  BDDScenarios: ['solution', 'value'],
  ERDModel: ['solution', 'context'],
  StateModel: ['solution', 'context'],
  SequenceDiagram: ['solution', 'stakeholder'],
  UseCase: ['solution', 'stakeholder', 'value'],
  RACIMatrix: ['stakeholder'],
  PowerInterestGrid: ['stakeholder'],
  ElicitationPlan: ['stakeholder', 'need'],
  ElicitationNotes: ['need', 'stakeholder'],
  MeetingMinutes: ['stakeholder', 'need', 'change'],
  BACCMFrameSnapshot: [
    'change',
    'need',
    'solution',
    'stakeholder',
    'value',
    'context',
  ],
  BACCMQuickAssessment: [
    'change',
    'need',
    'solution',
    'stakeholder',
    'value',
    'context',
  ],
  ExecutionPlan: ['change', 'context'],
  ClarificationLog: ['need', 'stakeholder', 'context'],
  GroundingViolationLog: [
    'change',
    'need',
    'solution',
    'stakeholder',
    'value',
    'context',
  ],
  HandoffPackage: ['solution', 'change', 'stakeholder'],
  AssumptionRegistry: ['solution', 'context'],
  ConstraintRegistry: ['solution', 'context'],
  GlossaryEntry: ['context'],
  DataLineage: ['solution', 'context'],
  NFRDocument: ['solution', 'value', 'context'],
  InterfaceSpec: ['solution', 'context'],
  CapabilityRequirement: ['change', 'need'],
  ValueStream: ['value', 'change'],
  BusinessMotivationModel: ['change', 'need', 'value'],
  ProcessImprovementPlan: ['change', 'solution'],
} as const;

/**
 * Validate that an artifact's declared `baccmDimensionsAddressed` matches
 * (is a subset of) the canonical mapping for its type. Returns true if valid.
 */
export function validateArtifactBACCMMapping(artifact: Artifact): boolean {
  const allowed = ArtifactBACCMMapping[artifact.type];
  if (!allowed || allowed.length === 0) {
    return false;
  }
  return artifact.baccmDimensionsAddressed.every((d) => allowed.includes(d));
}

// ============================================================
// TRACEABILITY VIOLATION TYPES
// Surfaced by BACCMTraceabilityEngine
// ============================================================

export interface TraceabilityViolation {
  artifactId: string;
  artifactType: ArtifactType;
  violationType:
    | 'OrphanedNoUpwardTrace'
    | 'MissingDownwardCoverage'
    | 'InconsistentBACCMMapping'
    | 'MissingEvidence';
  description: string;
  /** Optional remediation suggestion. */
  suggestedFix?: string;
}

export interface CoverageGap {
  /** A BACCM dimension or BusinessObjective ID that lacks coverage. */
  uncoveredEntity: string;
  /** What kind of coverage is missing. */
  missingCoverageType:
    | 'NoRequirementDerives'
    | 'NoSolutionSatisfies'
    | 'NoTestValidates';
  description: string;
}
