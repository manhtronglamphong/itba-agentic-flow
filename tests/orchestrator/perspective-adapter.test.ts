/**
 * @file Tests for PerspectiveAdapter — verifies Ch.10 perspective drives output format.
 */
import { describe, it, expect } from 'vitest';
import {
  PerspectiveAdaptation,
  getPerspectiveConfig,
  preferredArtifacts,
  requirementFormat,
} from '../../src/orchestrator/perspective-adapter.js';
import { createUnknownFrame } from '../../src/orchestrator/baccm-frame-constructor.js';

describe('PerspectiveAdaptation table', () => {
  it('defines all 5 BABOK perspectives', () => {
    expect(Object.keys(PerspectiveAdaptation)).toHaveLength(5);
  });

  it('Agile perspective uses UserStory format', () => {
    expect(PerspectiveAdaptation.Agile.requirementFormat).toBe('UserStory');
  });

  it('IT perspective uses FunctionalSpec format', () => {
    expect(PerspectiveAdaptation.InformationTechnology.requirementFormat).toBe('FunctionalSpec');
  });

  it('BPM perspective produces different primary artifacts than IT', () => {
    const bpm = PerspectiveAdaptation.BusinessProcessManagement.primaryArtifacts;
    const it = PerspectiveAdaptation.InformationTechnology.primaryArtifacts;
    expect(bpm).toContain('BPMNProcess');
    expect(it).toContain('UseCase');
    expect(bpm).not.toEqual(it);
  });
});

describe('getPerspectiveConfig', () => {
  it('throws if perspective is null', () => {
    const frame = createUnknownFrame('test', 'f1');
    expect(() => getPerspectiveConfig(frame)).toThrow();
  });

  it('returns Agile config when perspective is Agile', () => {
    const frame = createUnknownFrame('test', 'f1');
    const withAgile = { ...frame, context: { ...frame.context, perspective: 'Agile' as const } };
    const cfg = getPerspectiveConfig(withAgile);
    expect(cfg.requirementFormat).toBe('UserStory');
  });

  it('preferredArtifacts and requirementFormat work for each perspective', () => {
    const frame = createUnknownFrame('test', 'f1');
    const withBPM = {
      ...frame,
      context: { ...frame.context, perspective: 'BusinessProcessManagement' as const },
    };
    expect(preferredArtifacts(withBPM)).toContain('BPMNProcess');
    expect(requirementFormat(withBPM)).toBe('ProcessRequirement');
  });
});
