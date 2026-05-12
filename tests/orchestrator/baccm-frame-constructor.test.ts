/**
 * @file Tests for BACCMFrameConstructor — STEP 0 blocking gate.
 */
import { describe, it, expect } from 'vitest';
import {
  BACCMFrameConstructor,
  detectPrematureSolutioning,
  createUnknownFrame,
  type SemanticAnalyzer,
} from '../../src/orchestrator/baccm-frame-constructor.js';

const passthroughAnalyzer: SemanticAnalyzer = {
  async analyze() {
    return {};
  },
};

describe('detectPrematureSolutioning', () => {
  it('flags "Build a loyalty points system"', () => {
    expect(detectPrematureSolutioning('Build a loyalty points system').isPresumed).toBe(
      true
    );
  });

  it('flags Vietnamese "xây dựng tính năng CCQ"', () => {
    expect(detectPrematureSolutioning('xây dựng tính năng CCQ').isPresumed).toBe(true);
  });

  it('does NOT flag pure need statement', () => {
    expect(detectPrematureSolutioning('We need to reduce customer churn').isPresumed).toBe(
      false
    );
  });
});

describe('createUnknownFrame', () => {
  it('returns 6 dimensions all clarity=Unknown', () => {
    const f = createUnknownFrame('test input', 'frame-1');
    expect(f.change.clarity).toBe('Unknown');
    expect(f.need.clarity).toBe('Unknown');
    expect(f.solution.clarity).toBe('Unknown');
    expect(f.stakeholder.clarity).toBe('Unknown');
    expect(f.value.clarity).toBe('Unknown');
    expect(f.context.clarity).toBe('Unknown');
  });
});

describe('BACCMFrameConstructor.construct', () => {
  it('detects premature solutioning and sets isSolutionPresumed', async () => {
    const c = new BACCMFrameConstructor({ analyzer: passthroughAnalyzer });
    const frame = await c.construct('Build a loyalty points system for our app');
    expect(frame.solution.isSolutionPresumed).toBe(true);
    expect(frame.solution.evidence.length).toBeGreaterThan(0);
    expect(frame.solution.evidence[0]?.promotedToElicitation).toBe(true);
  });

  it('keeps isSolutionPresumed = false for pure need input', async () => {
    const c = new BACCMFrameConstructor({ analyzer: passthroughAnalyzer });
    const frame = await c.construct('We need to reduce customer churn');
    expect(frame.solution.isSolutionPresumed).toBe(false);
  });

  it('stamps the raw input as T2 evidence on Need', async () => {
    const c = new BACCMFrameConstructor({ analyzer: passthroughAnalyzer });
    const frame = await c.construct('Improve customer retention');
    const t2Evidence = frame.need.evidence.find((e) => e.tier === 'T2');
    expect(t2Evidence).toBeDefined();
  });
});
