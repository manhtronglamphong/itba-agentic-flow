/**
 * @file Artifact Registry — central index of all artifact factory functions.
 *
 * Each artifact factory enforces the BACCM dimension mapping. The registry
 * also exposes a lookup function for runtime dispatch.
 */

import type { Artifact, ArtifactType } from '../core/babok-artifact-contract.js';

import { makeBusinessCase } from './types/business-case.js';
import { makeCurrentStateAssessment } from './types/current-state-assessment.js';
import { makeFutureStateModel } from './types/future-state-model.js';
import { makeStakeholderMap } from './types/stakeholder-map.js';
import { makeBPMNProcess } from './types/bpmn-process.js';
import { makeKPIFramework } from './types/kpi-framework.js';
import { makeRiskMatrix } from './types/risk-matrix.js';
import { makeTraceabilityMatrix } from './types/traceability-matrix.js';
import { makeBRD } from './types/brd.js';
import { makeSRS } from './types/srs.js';
import { makeBDDScenarios } from './types/bdd-scenarios.js';
import { makeRACIMatrix } from './types/raci-matrix.js';
import { makeProductBacklog } from './types/product-backlog.js';
import { makeExecutionPlan } from './types/execution-plan.js';
import { makeMeetingMinutes } from './types/meeting-minutes.js';
import { makeHandoffPackage } from './types/handoff-package.js';
import { makeCapabilityGapAnalysis } from './types/capability-gap-analysis.js';

// ============================================================
// FACTORY MAP
// ============================================================

/**
 * Map of artifact factories keyed by artifact type. Used for runtime
 * dispatch when a task needs to emit an artifact by type-name only.
 */
export const ARTIFACT_FACTORIES = {
  BusinessCase: makeBusinessCase,
  CurrentStateAssessment: makeCurrentStateAssessment,
  FutureStateModel: makeFutureStateModel,
  StakeholderMap: makeStakeholderMap,
  BPMNProcess: makeBPMNProcess,
  KPIFramework: makeKPIFramework,
  RiskMatrix: makeRiskMatrix,
  TraceabilityMatrix: makeTraceabilityMatrix,
  BRD: makeBRD,
  SRS: makeSRS,
  BDDScenarios: makeBDDScenarios,
  RACIMatrix: makeRACIMatrix,
  ProductBacklog: makeProductBacklog,
  ExecutionPlan: makeExecutionPlan,
  MeetingMinutes: makeMeetingMinutes,
  HandoffPackage: makeHandoffPackage,
  CapabilityGapAnalysis: makeCapabilityGapAnalysis,
} as const;

export const IMPLEMENTED_ARTIFACT_TYPES: readonly ArtifactType[] = Object.keys(
  ARTIFACT_FACTORIES
) as readonly ArtifactType[];

// ============================================================
// IN-MEMORY REGISTRY (runtime artifact instances)
// ============================================================

export class ArtifactRegistry {
  private readonly artifacts = new Map<string, Artifact>();

  register(artifact: Artifact): void {
    this.artifacts.set(artifact.id, artifact);
  }

  get(id: string): Artifact | undefined {
    return this.artifacts.get(id);
  }

  byType(type: ArtifactType): readonly Artifact[] {
    return Array.from(this.artifacts.values()).filter((a) => a.type === type);
  }

  all(): readonly Artifact[] {
    return Array.from(this.artifacts.values());
  }

  /** Find artifacts that address a specific BACCM dimension. */
  byBACCMDimension(dim: string): readonly Artifact[] {
    return Array.from(this.artifacts.values()).filter((a) =>
      a.baccmDimensionsAddressed.includes(dim as never)
    );
  }
}
