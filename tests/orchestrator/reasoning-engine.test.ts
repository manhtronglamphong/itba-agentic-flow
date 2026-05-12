/**
 * @file Tests for ReasoningEngine — full pipeline integration.
 */
import { describe, it, expect } from 'vitest';
import { ReasoningEngine } from '../../src/orchestrator/reasoning-engine.js';
import type { SemanticAnalyzer } from '../../src/orchestrator/baccm-frame-constructor.js';
import { buildTaskRegistry } from '../../src/agents/agent-registry.js';
import { TECHNIQUE_REGISTRY } from '../../src/techniques/registry.js';

const stubAnalyzer: SemanticAnalyzer = {
  async analyze() {
    return {};
  },
};

describe('ReasoningEngine — pipeline integration', () => {
  const engine = new ReasoningEngine({
    analyzer: stubAnalyzer,
    taskRegistry: buildTaskRegistry(),
    techniqueRegistry: TECHNIQUE_REGISTRY,
  });

  it('returns a BACCM Quick Assessment in every response', async () => {
    const r = await engine.reason('We need to reduce customer churn');
    expect(r.quickAssessment).toBeDefined();
    expect(r.quickAssessment.change).toBeTypeOf('string');
    expect(r.quickAssessment.proceedDecision).toMatch(/Proceed|Clarify First|Blocked/);
  });

  it('blocks proceeding when frame has Unknown dimensions', async () => {
    const r = await engine.reason('Reduce churn');
    expect(r.completeness.canProceed).toBe(false);
    expect(r.executionPlan).toBeNull();
    expect(['Clarify First', 'Blocked']).toContain(r.quickAssessment.proceedDecision);
  });

  it('detects premature solutioning and surfaces it in Quick Assessment', async () => {
    const r = await engine.reason('Build a loyalty points system for our app');
    expect(r.frame.solution.isSolutionPresumed).toBe(true);
    expect(r.quickAssessment.solution).toMatch(/Premature/);
    // When context is unknown, BAPM-Planning wins per BLOCKING rule (BABOK §3 priority).
    // The premature-solutioning redirect to E&C activates only after context is resolved.
    expect(r.completeness.recommendedKnowledgeArea).toBe('BusinessAnalysisPlanningAndMonitoring');
  });

  it('redirects to ElicitationAndCollaboration when premature solutioning + context is set', async () => {
    const contextAwareAnalyzer = {
      async analyze() {
        return {
          context: {
            deliveryModel: 'Agile' as const,
            perspective: 'Agile' as const,
            clarity: 'Clear' as const,
            organizationalContext: 'Mobile app team',
            regulatoryConstraints: [],
            technicalConstraints: [],
            culturalFactors: [],
            externalForces: [],
            evidence: [],
          },
        };
      },
    };
    const engineWithCtx = new ReasoningEngine({
      analyzer: contextAwareAnalyzer,
      taskRegistry: buildTaskRegistry(),
      techniqueRegistry: TECHNIQUE_REGISTRY,
    });
    const r = await engineWithCtx.reason('Build a loyalty points system for our app');
    expect(r.frame.solution.isSolutionPresumed).toBe(true);
    expect(r.completeness.recommendedKnowledgeArea).toBe('ElicitationAndCollaboration');
  });

  it('derives underlying competencies (Ch.9)', async () => {
    const r = await engine.reason('We need to reduce customer churn');
    expect(r.competencies).toBeDefined();
    expect(r.competencies.analyticalThinking.assumptionsToChallenge.length).toBeGreaterThan(
      0
    );
  });

  it('counts 50 techniques in the registry', () => {
    expect(TECHNIQUE_REGISTRY.length).toBe(50);
  });

  it('exposes 29 BABOK tasks across 6 KA agents', () => {
    const tasks = buildTaskRegistry();
    expect(tasks.length).toBe(29);
  });
});
