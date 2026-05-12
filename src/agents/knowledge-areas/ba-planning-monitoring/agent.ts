/**
 * @file BAPM Agent — Business Analysis Planning and Monitoring
 * @babok BABOK v3 Chapter 3
 *
 * The BAPM agent ALWAYS runs concurrently with other KAs. It defines the
 * frame for analysis, governance, and performance — without it, downstream
 * KA work lacks structural support.
 */

import type { KnowledgeArea } from '../../../core/baccm-ontology.js';
import type { BABOKTask } from '../../../core/babok-task-contract.js';
import { BaseKnowledgeAreaAgent } from '../../knowledge-area-agent.js';

import { PlanBAApproachTask } from './tasks/plan-ba-approach.js';
import { PlanStakeholderEngagementTask } from './tasks/plan-stakeholder-engagement.js';
import { PlanBAGovernanceTask } from './tasks/plan-ba-governance.js';
import { PlanInformationManagementTask } from './tasks/plan-information-mgmt.js';
import { IdentifyBAPerformanceTask } from './tasks/identify-ba-performance.js';

export class BAPlanningMonitoringAgent extends BaseKnowledgeAreaAgent {
  readonly knowledgeArea: KnowledgeArea = 'BusinessAnalysisPlanningAndMonitoring';
  readonly chapterRef = '§3';
  readonly description =
    'Defines HOW business analysis is conducted: approach, stakeholder engagement plan, ' +
    'governance, information management, and performance metrics. Always runs concurrently ' +
    'with other KAs and must complete BAPM-3.1 before downstream agents activate.';

  readonly tasks: readonly BABOKTask[] = [
    PlanBAApproachTask,
    PlanStakeholderEngagementTask,
    PlanBAGovernanceTask,
    PlanInformationManagementTask,
    IdentifyBAPerformanceTask,
  ];
}

export const baPlanningMonitoringAgent = new BAPlanningMonitoringAgent();
