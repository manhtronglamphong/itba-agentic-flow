/**
 * @file RADD Agent — Requirements Analysis and Design Definition
 * @babok BABOK v3 Chapter 7
 */
import type { KnowledgeArea } from '../../../core/baccm-ontology.js';
import type { BABOKTask } from '../../../core/babok-task-contract.js';
import { BaseKnowledgeAreaAgent } from '../../knowledge-area-agent.js';

import { SpecifyAndModelRequirementsTask } from './tasks/specify-and-model-requirements.js';
import { VerifyRequirementsTask } from './tasks/verify-requirements.js';
import { ValidateRequirementsTask } from './tasks/validate-requirements.js';
import { DefineRequirementsArchitectureTask } from './tasks/define-requirements-architecture.js';
import { DefineDesignOptionsTask } from './tasks/define-design-options.js';

export class RequirementsAnalysisDesignAgent extends BaseKnowledgeAreaAgent {
  readonly knowledgeArea: KnowledgeArea = 'RequirementsAnalysisAndDesignDefinition';
  readonly chapterRef = '§7';
  readonly description =
    'Specifies, verifies, validates, structures, and surfaces design options for ' +
    'requirements. Activates once need is validated and SA is mostly complete.';

  readonly tasks: readonly BABOKTask[] = [
    SpecifyAndModelRequirementsTask,
    VerifyRequirementsTask,
    ValidateRequirementsTask,
    DefineRequirementsArchitectureTask,
    DefineDesignOptionsTask,
  ];
}

export const requirementsAnalysisDesignAgent = new RequirementsAnalysisDesignAgent();
