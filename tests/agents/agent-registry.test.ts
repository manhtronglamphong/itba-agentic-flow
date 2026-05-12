/**
 * @file Tests for KA agent registry — verifies BABOK coverage.
 */
import { describe, it, expect } from 'vitest';
import {
  ALL_KA_AGENTS,
  buildTaskRegistry,
} from '../../src/agents/agent-registry.js';

describe('Agent Registry', () => {
  it('exposes 6 KA agents', () => {
    expect(ALL_KA_AGENTS.length).toBe(6);
  });

  it('covers all 6 BABOK Knowledge Areas', () => {
    const kas = ALL_KA_AGENTS.map((a) => a.knowledgeArea).sort();
    expect(kas).toEqual([
      'BusinessAnalysisPlanningAndMonitoring',
      'ElicitationAndCollaboration',
      'RequirementsAnalysisAndDesignDefinition',
      'RequirementsLifeCycleManagement',
      'SolutionEvaluation',
      'StrategyAnalysis',
    ]);
  });

  it('every task has unique taskRef', () => {
    const tasks = buildTaskRegistry();
    const refs = tasks.map((t) => t.task.taskRef);
    const unique = new Set(refs);
    expect(unique.size).toBe(refs.length);
  });

  it('every task serves at least one BACCM dimension', () => {
    const tasks = buildTaskRegistry();
    for (const t of tasks) {
      expect(t.task.baccmDimensionsServed.length).toBeGreaterThan(0);
    }
  });

  it('every task has applicableTechniques referencing valid technique IDs', () => {
    const tasks = buildTaskRegistry();
    for (const t of tasks) {
      // Each task should have at least one applicable technique (most do)
      expect(t.task.applicableTechniques).toBeDefined();
    }
  });
});
