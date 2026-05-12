/**
 * @file BACCM Traceability Engine
 *
 * Live engine that detects orphaned requirements, coverage gaps, and
 * generates TraceabilityMatrix artifacts on demand.
 *
 * @babok BABOK v3 §5.1 Trace Requirements — traceability must be continuous,
 * not periodic. This replaces the legacy static coverage_report.md.
 */

import type {
  Artifact,
  CoverageGap,
  TraceabilityViolation,
} from '../core/babok-artifact-contract.js';
import type { ArtifactRegistry } from '../artifacts/registry.js';
import { makeTraceabilityMatrix } from '../artifacts/types/traceability-matrix.js';
import { TraceabilityGraph, type TraceNode } from './graph-model.js';
import { BACCM_DIMENSIONS } from '../core/baccm-ontology.js';

// ============================================================
// ENGINE OPTIONS
// ============================================================

export interface BACCMTraceabilityEngineOptions {
  artifactRegistry: ArtifactRegistry;
}

// ============================================================
// ENGINE
// ============================================================

export class BACCMTraceabilityEngine {
  private readonly registry: ArtifactRegistry;
  private graph: TraceabilityGraph;

  constructor(options: BACCMTraceabilityEngineOptions) {
    this.registry = options.artifactRegistry;
    this.graph = new TraceabilityGraph();
    this.rebuild();
  }

  /** Rebuild the traceability graph from the artifact registry. */
  rebuild(): void {
    this.graph = new TraceabilityGraph();
    // Seed BACCM dimensions
    for (const dim of BACCM_DIMENSIONS) {
      this.graph.addNode({
        id: `BACCM:${dim}`,
        kind: 'BACCMDimension',
        label: dim,
        metadata: { baccmDimension: dim },
      });
    }
    // Ingest all artifacts
    for (const artifact of this.registry.all()) {
      this.graph.ingestArtifact(artifact);
    }
  }

  /**
   * Validate that ALL requirements (typed as Artifacts of kind SRS or
   * ProductBacklog) trace upward to a BACCM Need / Objective / Goal.
   * Returns the list of violations (orphans).
   */
  validateUpwardTraceability(): readonly TraceabilityViolation[] {
    const violations: TraceabilityViolation[] = [];
    const reqArtifacts = [
      ...this.registry.byType('SRS'),
      ...this.registry.byType('ProductBacklog'),
      ...this.registry.byType('BRD'),
    ];

    for (const reqArtifact of reqArtifacts) {
      const artifactNodeId = `Artifact:${reqArtifact.id}`;
      const outgoing = this.graph.outgoing(artifactNodeId);
      const tracesToNeed = outgoing.some(
        (e) => e.toNodeId === 'BACCM:need' || e.toNodeId.endsWith(':need')
      );
      if (!tracesToNeed) {
        violations.push({
          artifactId: reqArtifact.id,
          artifactType: reqArtifact.type,
          violationType: 'OrphanedNoUpwardTrace',
          description: `${reqArtifact.type} '${reqArtifact.id}' has no upward trace to BACCM Need. Requirements must trace to a business need.`,
          suggestedFix:
            'Add traceability link: this artifact -> BACCM:need (relationship: derives or traces).',
        });
      }
    }
    return violations;
  }

  /**
   * Validate that every BACCM Need has at least one downward requirement
   * coverage. Returns gaps where a dimension is uncovered.
   */
  validateDownwardCoverage(): readonly CoverageGap[] {
    const gaps: CoverageGap[] = [];
    for (const dim of BACCM_DIMENSIONS) {
      const dimNodeId = `BACCM:${dim}`;
      const incoming = this.graph.incoming(dimNodeId);
      const hasRequirement = incoming.some((e) => {
        const from = this.graph.getNode(e.fromNodeId);
        return from?.kind === 'Artifact';
      });
      if (!hasRequirement) {
        gaps.push({
          uncoveredEntity: dim,
          missingCoverageType: 'NoRequirementDerives',
          description: `BACCM dimension '${dim}' has no artifact addressing it.`,
        });
      }
    }
    return gaps;
  }

  /**
   * Alerts on orphaned artifacts — those that have no upward trace.
   * Distinct from validateUpwardTraceability which returns Violations.
   */
  detectOrphans(): readonly Artifact[] {
    const orphans: Artifact[] = [];
    for (const artifact of this.registry.all()) {
      const artifactNodeId = `Artifact:${artifact.id}`;
      const outgoing = this.graph.outgoing(artifactNodeId);
      if (outgoing.length === 0) {
        orphans.push(artifact);
      }
    }
    return orphans;
  }

  /**
   * Generate a TraceabilityMatrix artifact summarizing all current traces.
   */
  generateTraceabilityMatrix(producedByTask: string): Artifact {
    const allArtifacts = this.registry.all();
    const links = allArtifacts.map((a) => ({
      requirementId: a.id,
      upwardTraces: this.graph.outgoing(`Artifact:${a.id}`).map((e) => ({
        type: this.classifyTraceTarget(e.toNodeId),
        targetId: e.toNodeId,
      })),
      downwardTraces: this.graph.incoming(`Artifact:${a.id}`).map((e) => ({
        type: this.classifyTraceSource(e.fromNodeId),
        targetId: e.fromNodeId,
      })),
    }));

    const orphans = this.detectOrphans().map((o) => o.id);
    const totalArtifacts = allArtifacts.length;
    const tracedArtifacts = totalArtifacts - orphans.length;
    const coveragePercent =
      totalArtifacts === 0 ? 100 : Math.round((tracedArtifacts / totalArtifacts) * 100);

    return makeTraceabilityMatrix(
      { links, orphans, coveragePercent },
      producedByTask,
      'BusinessArchitecture'
    );
  }

  // ---- Diagnostic helpers ----

  /**
   * Compact summary string suitable for the BACCM Quick Assessment block.
   */
  summary(): string {
    const totalNodes = this.graph.allNodes().length;
    const totalEdges = this.graph.allEdges().length;
    const orphans = this.detectOrphans();
    const upwardViolations = this.validateUpwardTraceability();
    const downwardGaps = this.validateDownwardCoverage();
    return (
      `Traceability: ${totalNodes} nodes / ${totalEdges} edges; ` +
      `${orphans.length} orphaned artifacts; ` +
      `${upwardViolations.length} upward violations; ` +
      `${downwardGaps.length} BACCM dimensions uncovered.`
    );
  }

  private classifyTraceTarget(nodeId: string): 'Goal' | 'Objective' | 'Need' {
    if (nodeId === 'BACCM:need') return 'Need';
    if (nodeId.endsWith(':value') || nodeId.endsWith(':change')) return 'Objective';
    return 'Goal';
  }

  private classifyTraceSource(nodeId: string): 'Solution' | 'Component' | 'Test' {
    const node: TraceNode | undefined = this.graph.getNode(nodeId);
    if (node?.metadata.artifactType === 'BDDScenarios') return 'Test';
    if (node?.metadata.artifactType === 'SRS') return 'Component';
    return 'Solution';
  }
}
