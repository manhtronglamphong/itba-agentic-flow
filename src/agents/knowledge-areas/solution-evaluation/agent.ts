/**
 * @file Solution Evaluation Agent
 * @babok BABOK v3 Chapter 8
 */
import type { KnowledgeArea } from '../../../core/baccm-ontology.js';
import type { BABOKTask } from '../../../core/babok-task-contract.js';
import { BaseKnowledgeAreaAgent } from '../../knowledge-area-agent.js';

import { MeasureSolutionPerformanceTask } from './tasks/measure-solution-performance.js';
import { AnalyzePerformanceMeasuresTask } from './tasks/analyze-performance-measures.js';
import { AssessSolutionLimitationsTask } from './tasks/assess-solution-limitations.js';
import { AssessEnterpriseLimitationsTask } from './tasks/assess-enterprise-limitations.js';
import { RecommendActionsTask } from './tasks/recommend-actions.js';

export class SolutionEvaluationAgent extends BaseKnowledgeAreaAgent {
  readonly knowledgeArea: KnowledgeArea = 'SolutionEvaluation';
  readonly chapterRef = '§8';
  readonly description =
    'Evaluates a deployed solution\'s actual value, identifies limitations, and ' +
    'recommends improvements. Activates after the solution is in production.';

  readonly tasks: readonly BABOKTask[] = [
    MeasureSolutionPerformanceTask,
    AnalyzePerformanceMeasuresTask,
    AssessSolutionLimitationsTask,
    AssessEnterpriseLimitationsTask,
    RecommendActionsTask,
  ];
}

export const solutionEvaluationAgent = new SolutionEvaluationAgent();
