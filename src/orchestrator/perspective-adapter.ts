/**
 * @file Perspective Adapter — BABOK Chapter 10
 *
 * Adapts ALL outputs — artifact format, terminology, granularity,
 * stakeholder vocabulary — based on context.perspective.
 *
 * @babok BABOK v3 Chapter 10 — Perspectives
 *
 * --------------------------------------------------------------------------
 * SEMANTIC PRINCIPLE
 * --------------------------------------------------------------------------
 * Different perspectives produce different artifacts from the same input.
 * An Agile team gets User Stories + Acceptance Criteria.
 * An IT team gets Use Cases + System Context Diagrams.
 * A BPM team gets BPMN + RACI.
 *
 * This is NOT cosmetic — the perspective drives:
 *   - Requirement format (User Story vs Functional Spec vs Capability Need)
 *   - Primary artifacts emitted
 *   - Terminology used with stakeholders
 *   - Planning horizon (rolling sprint vs annual)
 *   - Traceability granularity
 */

import type {
  BABOKPerspective,
  BACCMFrame,
} from '../core/baccm-ontology.js';
import type { ArtifactType } from '../core/babok-artifact-contract.js';

// ============================================================
// PERSPECTIVE CONFIG
// ============================================================

export interface PerspectiveConfig {
  /** Format used for requirements/specifications. */
  requirementFormat:
    | 'UserStory'
    | 'DataRequirement'
    | 'FunctionalSpec'
    | 'CapabilityRequirement'
    | 'ProcessRequirement';
  /** Artifact types this perspective primarily emits. */
  primaryArtifacts: readonly ArtifactType[];
  /** Terminology overrides — used when generating output text. */
  terminology: {
    requirement: string;
    stakeholder: string;
    change: string;
  };
  /** How far ahead the team plans. */
  planningHorizon:
    | 'Rolling 2-sprint'
    | 'Quarterly'
    | 'Release-based'
    | 'Annual/Strategic'
    | 'Process cycle';
  /** Granularity of traceability links. */
  traceabilityGranularity:
    | 'Story-level'
    | 'Metric-to-source'
    | 'Requirement-to-component'
    | 'Goal-to-capability'
    | 'Activity-level';
  /** Documentation formality the perspective expects. */
  documentationFormality: 'Formal' | 'Lightweight' | 'Mixed';
}

// ============================================================
// PERSPECTIVE TABLE
// One config per BABOK Ch.10 perspective.
// ============================================================

export const PerspectiveAdaptation: Record<BABOKPerspective, PerspectiveConfig> = {
  Agile: {
    requirementFormat: 'UserStory',
    primaryArtifacts: ['ProductBacklog', 'AcceptanceCriteria', 'BDDScenarios', 'UserJourney'],
    terminology: {
      requirement: 'story',
      stakeholder: 'product owner',
      change: 'increment',
    },
    planningHorizon: 'Rolling 2-sprint',
    traceabilityGranularity: 'Story-level',
    documentationFormality: 'Lightweight',
  },

  BusinessIntelligence: {
    requirementFormat: 'DataRequirement',
    primaryArtifacts: ['DataDictionary', 'DataLineage', 'KPIFramework', 'NFRDocument'],
    terminology: {
      requirement: 'data requirement',
      stakeholder: 'data consumer',
      change: 'data initiative',
    },
    planningHorizon: 'Quarterly',
    traceabilityGranularity: 'Metric-to-source',
    documentationFormality: 'Formal',
  },

  InformationTechnology: {
    requirementFormat: 'FunctionalSpec',
    primaryArtifacts: ['UseCase', 'ContextDiagram', 'InterfaceSpec', 'NFRDocument', 'SRS'],
    terminology: {
      requirement: 'functional requirement',
      stakeholder: 'system user',
      change: 'release',
    },
    planningHorizon: 'Release-based',
    traceabilityGranularity: 'Requirement-to-component',
    documentationFormality: 'Formal',
  },

  BusinessArchitecture: {
    requirementFormat: 'CapabilityRequirement',
    primaryArtifacts: [
      'CapabilityMap',
      'ValueStream',
      'BusinessMotivationModel',
      'BusinessCase',
    ],
    terminology: {
      requirement: 'capability need',
      stakeholder: 'capability owner',
      change: 'strategic initiative',
    },
    planningHorizon: 'Annual/Strategic',
    traceabilityGranularity: 'Goal-to-capability',
    documentationFormality: 'Formal',
  },

  BusinessProcessManagement: {
    requirementFormat: 'ProcessRequirement',
    primaryArtifacts: [
      'BPMNProcess',
      'KPIFramework',
      'RACIMatrix',
      'ProcessImprovementPlan',
    ],
    terminology: {
      requirement: 'process requirement',
      stakeholder: 'process owner',
      change: 'process redesign',
    },
    planningHorizon: 'Process cycle',
    traceabilityGranularity: 'Activity-level',
    documentationFormality: 'Mixed',
  },
} as const;

// ============================================================
// ADAPTER FUNCTIONS
// ============================================================

/**
 * Get the perspective config for a given frame. Throws if no perspective
 * is set — the orchestrator should never reach this without one.
 */
export function getPerspectiveConfig(frame: BACCMFrame): PerspectiveConfig {
  const p = frame.context.perspective;
  if (p === null) {
    throw new Error(
      'PerspectiveAdapter: context.perspective is null. Cannot adapt outputs. ' +
        'Run baccm-completeness-validator first and resolve the Blocking clarification.'
    );
  }
  return PerspectiveAdaptation[p];
}

/**
 * Map a generic concept to the perspective's terminology.
 * Used when generating output text for stakeholders.
 */
export function adaptTerm(
  frame: BACCMFrame,
  term: keyof PerspectiveConfig['terminology']
): string {
  return getPerspectiveConfig(frame).terminology[term];
}

/**
 * Return the artifact types this perspective prioritizes for output.
 * The execution-planner uses this to bias artifact selection.
 */
export function preferredArtifacts(
  frame: BACCMFrame
): readonly ArtifactType[] {
  return getPerspectiveConfig(frame).primaryArtifacts;
}

/**
 * Check whether an artifact type is canonical for the perspective.
 * Non-canonical artifacts still produce, but with a perspective-mismatch warning.
 */
export function isArtifactCanonicalForPerspective(
  frame: BACCMFrame,
  artifact: ArtifactType
): boolean {
  return preferredArtifacts(frame).includes(artifact);
}

/**
 * Adapt a documentation formality decision based on perspective.
 * Used by tasks that emit BRD/SRS vs. lightweight stories.
 */
export function formality(
  frame: BACCMFrame
): 'Formal' | 'Lightweight' | 'Mixed' {
  return getPerspectiveConfig(frame).documentationFormality;
}

/**
 * Adapt a requirement format string for output rendering.
 */
export function requirementFormat(
  frame: BACCMFrame
): PerspectiveConfig['requirementFormat'] {
  return getPerspectiveConfig(frame).requirementFormat;
}
