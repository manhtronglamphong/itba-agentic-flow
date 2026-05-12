/**
 * @file BACCM Traceability Graph Model
 *
 * Nodes = BACCM dimensions + Artifacts + Requirements.
 * Edges = BABOK-defined relationship types (derives / refines / traces / etc.).
 *
 * @babok BABOK v3 §5.1 Trace Requirements
 */

import type {
  Artifact,
  ArtifactType,
  BACCMTraceabilityLink,
  TraceabilityRelationship,
} from '../core/babok-artifact-contract.js';
import type { BACCMDimensionKey } from '../core/baccm-ontology.js';

// ============================================================
// NODE & EDGE TYPES
// ============================================================

export type TraceNodeKind = 'BACCMDimension' | 'Artifact' | 'Requirement';

export interface TraceNode {
  id: string;
  kind: TraceNodeKind;
  /** Human-readable label, e.g., 'change', 'BRD-abc123', or 'REQ-001'. */
  label: string;
  /** Discriminator-typed metadata. */
  metadata: {
    baccmDimension?: BACCMDimensionKey;
    artifactType?: ArtifactType;
    requirementId?: string;
  };
}

export interface TraceEdge {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  relationship: TraceabilityRelationship;
  justification: string;
  createdByTask: string;
  createdAt: string;
}

// ============================================================
// GRAPH STRUCTURE
// ============================================================

export class TraceabilityGraph {
  private readonly nodes = new Map<string, TraceNode>();
  private readonly edges: TraceEdge[] = [];

  // ---- Node API ----
  addNode(node: TraceNode): void {
    this.nodes.set(node.id, node);
  }

  getNode(id: string): TraceNode | undefined {
    return this.nodes.get(id);
  }

  allNodes(): readonly TraceNode[] {
    return Array.from(this.nodes.values());
  }

  // ---- Edge API ----
  addEdge(edge: TraceEdge): void {
    if (!this.nodes.has(edge.fromNodeId)) {
      throw new Error(
        `TraceabilityGraph: cannot add edge — fromNodeId '${edge.fromNodeId}' not registered.`
      );
    }
    if (!this.nodes.has(edge.toNodeId)) {
      throw new Error(
        `TraceabilityGraph: cannot add edge — toNodeId '${edge.toNodeId}' not registered.`
      );
    }
    this.edges.push(edge);
  }

  allEdges(): readonly TraceEdge[] {
    return this.edges;
  }

  outgoing(nodeId: string): readonly TraceEdge[] {
    return this.edges.filter((e) => e.fromNodeId === nodeId);
  }

  incoming(nodeId: string): readonly TraceEdge[] {
    return this.edges.filter((e) => e.toNodeId === nodeId);
  }

  // ---- Convenience: build from artifact registry ----
  /**
   * Bulk-register an artifact's nodes + edges from its BACCMTraceabilityLink[].
   */
  ingestArtifact(artifact: Artifact): void {
    const artifactNodeId = `Artifact:${artifact.id}`;
    if (!this.nodes.has(artifactNodeId)) {
      this.addNode({
        id: artifactNodeId,
        kind: 'Artifact',
        label: artifact.id,
        metadata: { artifactType: artifact.type },
      });
    }

    // Ensure dimension nodes exist for all addressed dimensions
    for (const dim of artifact.baccmDimensionsAddressed) {
      const dimNodeId = `BACCM:${dim}`;
      if (!this.nodes.has(dimNodeId)) {
        this.addNode({
          id: dimNodeId,
          kind: 'BACCMDimension',
          label: dim,
          metadata: { baccmDimension: dim },
        });
      }
      // Auto-edge: artifact addresses dimension
      this.addEdge({
        id: `${artifact.id}-addresses-${dim}-${Math.random().toString(36).slice(2, 6)}`,
        fromNodeId: artifactNodeId,
        toNodeId: dimNodeId,
        relationship: 'traces',
        justification: `Artifact ${artifact.type} addresses BACCM dimension ${dim}`,
        createdByTask: artifact.producedByTask,
        createdAt: artifact.createdAt,
      });
    }

    // Ingest the artifact's declared traceability links
    for (const link of artifact.traceability) {
      this.ingestLink(link, artifactNodeId);
    }
  }

  private ingestLink(link: BACCMTraceabilityLink, defaultFromId: string): void {
    const fromId = link.fromDimension.startsWith('Artifact:')
      ? link.fromDimension
      : link.fromDimension.startsWith('BACCM:')
        ? link.fromDimension
        : defaultFromId;
    const toId = link.toDimension.startsWith('Artifact:')
      ? link.toDimension
      : link.toDimension.startsWith('BACCM:')
        ? link.toDimension
        : `BACCM:${link.toDimension}`;

    if (!this.nodes.has(toId)) {
      this.addNode({
        id: toId,
        kind: toId.startsWith('Artifact:') ? 'Artifact' : 'BACCMDimension',
        label: toId,
        metadata: {},
      });
    }

    this.addEdge({
      id: `${fromId}-${link.relationship}-${toId}-${Math.random().toString(36).slice(2, 6)}`,
      fromNodeId: fromId,
      toNodeId: toId,
      relationship: link.relationship,
      justification: link.justification,
      createdByTask: link.createdByTask,
      createdAt: link.createdAt,
    });
  }
}
