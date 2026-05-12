/**
 * @file Tests for BACCMTraceabilityEngine — orphan detection, coverage.
 */
import { describe, it, expect } from 'vitest';
import { ArtifactRegistry } from '../../src/artifacts/registry.js';
import { BACCMTraceabilityEngine } from '../../src/traceability/baccm-engine.js';
import { makeSRS } from '../../src/artifacts/types/srs.js';
import { makeStakeholderMap } from '../../src/artifacts/types/stakeholder-map.js';

describe('BACCMTraceabilityEngine', () => {
  it('detects orphaned SRS (no upward trace to BACCM Need)', () => {
    const registry = new ArtifactRegistry();
    const srs = makeSRS(
      {
        functionalRequirements: [{ id: 'FR-1', statement: 'login', priority: 'Must' }],
        nonFunctionalRequirements: [],
        externalInterfaces: [],
        dataRequirements: [],
      },
      'RADD-7.1'
    );
    registry.register(srs);
    const engine = new BACCMTraceabilityEngine({ artifactRegistry: registry });
    // SRS auto-addresses solution + context dimensions, but no explicit Need link
    const violations = engine.validateUpwardTraceability();
    // Auto-mapping covers solution/context dimensions; explicit BACCM:need link absent
    expect(violations.length).toBeGreaterThanOrEqual(1);
  });

  it('reports downward coverage gaps when no artifact addresses a dimension', () => {
    const registry = new ArtifactRegistry();
    // Register only StakeholderMap (covers only 'stakeholder' dimension)
    registry.register(
      makeStakeholderMap(
        {
          profiles: [],
          decisionAuthority: 'CPO',
          missingStakeholders: [],
          hasConflictingInterests: false,
        },
        'BAPM-3.2'
      )
    );
    const engine = new BACCMTraceabilityEngine({ artifactRegistry: registry });
    const gaps = engine.validateDownwardCoverage();
    // 5 of 6 dimensions should be uncovered
    expect(gaps.length).toBe(5);
  });

  it('generates a TraceabilityMatrix artifact on demand', () => {
    const registry = new ArtifactRegistry();
    registry.register(
      makeStakeholderMap(
        {
          profiles: [],
          decisionAuthority: 'CPO',
          missingStakeholders: [],
          hasConflictingInterests: false,
        },
        'BAPM-3.2'
      )
    );
    const engine = new BACCMTraceabilityEngine({ artifactRegistry: registry });
    const tm = engine.generateTraceabilityMatrix('RLCM-5.1');
    expect(tm.type).toBe('TraceabilityMatrix');
    expect(tm.baccmDimensionsAddressed).toContain('need');
  });
});
