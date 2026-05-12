/**
 * @file Tests for technique registry — verifies all 50 techniques.
 */
import { describe, it, expect } from 'vitest';
import {
  TECHNIQUE_REGISTRY,
  TECHNIQUE_COUNT,
  getTechniqueById,
  getTechniquesByCategory,
} from '../../src/techniques/registry.js';

describe('Technique Registry', () => {
  it('contains exactly 50 techniques', () => {
    expect(TECHNIQUE_REGISTRY.length).toBe(50);
    expect(TECHNIQUE_COUNT).toBe(50);
  });

  it('every techniqueId is unique', () => {
    const ids = TECHNIQUE_REGISTRY.map((e) => e.techniqueId);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });

  it('every technique declares a primary BACCM dimension', () => {
    for (const e of TECHNIQUE_REGISTRY) {
      expect(e.module.primaryBACCMDimension).toBeDefined();
    }
  });

  it('includes Data Mining (10.14) — the previously-missing technique', () => {
    const dm = getTechniqueById('data-mining');
    expect(dm).toBeDefined();
    expect(dm?.baBookRef).toBe('§10.14');
  });

  it('category breakdown sums to 50', () => {
    const elic = getTechniquesByCategory('elicitation').length;
    const ana = getTechniquesByCategory('analysis').length;
    const strat = getTechniquesByCategory('strategy').length;
    const reqMgmt = getTechniquesByCategory('requirements-mgmt').length;
    const fac = getTechniquesByCategory('facilitation').length;
    expect(elic + ana + strat + reqMgmt + fac).toBe(50);
  });
});
