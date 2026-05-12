/**
 * @file Strategy Analysis Agent
 * @babok BABOK v3 Chapter 6
 *
 * The Strategy Analysis agent is the FIRST KA invoked for any unvalidated need.
 * It establishes the foundation on which RADD and downstream KAs operate.
 */
import type { KnowledgeArea } from '../../../core/baccm-ontology.js';
import type { BABOKTask } from '../../../core/babok-task-contract.js';
import { BaseKnowledgeAreaAgent } from '../../knowledge-area-agent.js';

import { AnalyzeCurrentStateTask } from './tasks/analyze-current-state.js';
import { DefineFutureStateTask } from './tasks/define-future-state.js';
import { AssessRisksTask } from './tasks/assess-risks.js';
import { DefineChangeStrategyTask } from './tasks/define-change-strategy.js';
import { DefineSolutionScopeTask } from './tasks/define-solution-scope.js';

export class StrategyAnalysisAgent extends BaseKnowledgeAreaAgent {
  readonly knowledgeArea: KnowledgeArea = 'StrategyAnalysis';
  readonly chapterRef = '§6';
  readonly description =
    'Establishes the WHY and WHERE — current state, future state, risks, change strategy, ' +
    'solution scope. Owns the BACCM Need and Value dimensions until validated.';

  readonly tasks: readonly BABOKTask[] = [
    AnalyzeCurrentStateTask,
    DefineFutureStateTask,
    AssessRisksTask,
    DefineChangeStrategyTask,
    DefineSolutionScopeTask,
  ];
}

export const strategyAnalysisAgent = new StrategyAnalysisAgent();
