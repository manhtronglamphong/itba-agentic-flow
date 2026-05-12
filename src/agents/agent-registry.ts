/**
 * @file Agent Registry — central export of all 6 KA agents.
 *
 * The reasoning engine imports this registry to populate its task registry.
 */

import type { KnowledgeAreaAgent } from './knowledge-area-agent.js';
import { baPlanningMonitoringAgent } from './knowledge-areas/ba-planning-monitoring/agent.js';
import { elicitationCollaborationAgent } from './knowledge-areas/elicitation-collaboration/agent.js';
import { requirementsLifecycleAgent } from './knowledge-areas/requirements-lifecycle/agent.js';
import { strategyAnalysisAgent } from './knowledge-areas/strategy-analysis/agent.js';
import { requirementsAnalysisDesignAgent } from './knowledge-areas/requirements-analysis-design/agent.js';
import { solutionEvaluationAgent } from './knowledge-areas/solution-evaluation/agent.js';
import type { TaskRegistryEntry } from '../orchestrator/execution-planner.js';

export const ALL_KA_AGENTS: readonly KnowledgeAreaAgent[] = [
  baPlanningMonitoringAgent,
  elicitationCollaborationAgent,
  requirementsLifecycleAgent,
  strategyAnalysisAgent,
  requirementsAnalysisDesignAgent,
  solutionEvaluationAgent,
];

/**
 * Build the full TaskRegistryEntry array consumed by the ExecutionPlanner.
 * Concatenates every agent's tasks.
 */
export function buildTaskRegistry(): readonly TaskRegistryEntry[] {
  return ALL_KA_AGENTS.flatMap((agent) => agent.toTaskRegistryEntries());
}

export {
  baPlanningMonitoringAgent,
  elicitationCollaborationAgent,
  requirementsLifecycleAgent,
  strategyAnalysisAgent,
  requirementsAnalysisDesignAgent,
  solutionEvaluationAgent,
};
