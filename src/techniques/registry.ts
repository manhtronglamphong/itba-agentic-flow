/**
 * @file Technique Registry — central index of all 50 BABOK v3 techniques.
 *
 * @babok BABOK v3 Chapter 10
 */

import type {
  BABOKTechnique,
  TechniqueRegistryEntry,
  TechniqueCategory,
} from '../core/babok-technique-contract.js';

// Elicitation (10)
import { Brainstorming } from './elicitation/brainstorming.js';
import { CollaborativeGames } from './elicitation/collaborative-games.js';
import { DocumentAnalysis } from './elicitation/document-analysis.js';
import { FocusGroups } from './elicitation/focus-groups.js';
import { InterfaceAnalysis } from './elicitation/interface-analysis.js';
import { Interviews } from './elicitation/interviews.js';
import { Observation } from './elicitation/observation.js';
import { Prototyping } from './elicitation/prototyping.js';
import { RequirementsWorkshops } from './elicitation/requirements-workshops.js';
import { SurveyQuestionnaire } from './elicitation/survey-questionnaire.js';

// Analysis (21)
import { AcceptanceEvaluationCriteria } from './analysis/acceptance-evaluation-criteria.js';
import { BusinessCapabilityAnalysis } from './analysis/business-capability-analysis.js';
import { BusinessModelCanvas } from './analysis/business-model-canvas.js';
import { BusinessRulesAnalysis } from './analysis/business-rules-analysis.js';
import { DataDictionary } from './analysis/data-dictionary.js';
import { DataFlowDiagrams } from './analysis/data-flow-diagrams.js';
import { DataModeling } from './analysis/data-modeling.js';
import { DataMining } from './analysis/data-mining.js';
import { DecisionAnalysis } from './analysis/decision-analysis.js';
import { DecisionModeling } from './analysis/decision-modeling.js';
import { FunctionalDecomposition } from './analysis/functional-decomposition.js';
import { Glossary } from './analysis/glossary.js';
import { MetricsAndKPIs } from './analysis/metrics-and-kpis.js';
import { MindMapping } from './analysis/mind-mapping.js';
import { NonFunctionalRequirements } from './analysis/non-functional-requirements.js';
import { ProcessAnalysis } from './analysis/process-analysis.js';
import { ProcessModeling } from './analysis/process-modeling.js';
import { RootCauseAnalysis } from './analysis/root-cause-analysis.js';
import { ScopeModeling } from './analysis/scope-modeling.js';
import { SequenceDiagrams } from './analysis/sequence-diagrams.js';
import { StateModeling } from './analysis/state-modeling.js';
import { UseCasesAndScenarios } from './analysis/use-cases-and-scenarios.js';

// Strategy (9)
import { Benchmarking } from './strategy/benchmarking.js';
import { BusinessCases } from './strategy/business-cases.js';
import { FinancialAnalysis } from './strategy/financial-analysis.js';
import { ForceFieldAnalysis } from './strategy/force-field-analysis.js';
import { LessonsLearned } from './strategy/lessons-learned.js';
import { OrganizationalModelling } from './strategy/organizational-modelling.js';
import { RiskAnalysisAssessment } from './strategy/risk-analysis-assessment.js';
import { SWOTAnalysis } from './strategy/swot-analysis.js';
import { VendorAssessment } from './strategy/vendor-assessment.js';

// Requirements Management (6)
import { BacklogManagement } from './requirements-mgmt/backlog-management.js';
import { Estimation } from './requirements-mgmt/estimation.js';
import { ItemTracking } from './requirements-mgmt/item-tracking.js';
import { Prioritization } from './requirements-mgmt/prioritization.js';
import { Reviews } from './requirements-mgmt/reviews.js';
import { RolesAndPermissions } from './requirements-mgmt/roles-and-permissions.js';

// Facilitation (4)
import { StakeholderListMapPersonas } from './facilitation/stakeholder-list-map-personas.js';
import { UserStories } from './facilitation/user-stories.js';
import { Workshops } from './facilitation/workshops.js';

// ============================================================
// REGISTRY ENTRIES (50 total)
// ============================================================

export const TECHNIQUE_REGISTRY: readonly TechniqueRegistryEntry[] = [
  // Elicitation
  { techniqueId: 'brainstorming', category: 'elicitation', module: Brainstorming },
  { techniqueId: 'collaborative-games', category: 'elicitation', module: CollaborativeGames },
  { techniqueId: 'document-analysis', category: 'elicitation', module: DocumentAnalysis },
  { techniqueId: 'focus-groups', category: 'elicitation', module: FocusGroups },
  { techniqueId: 'interface-analysis', category: 'elicitation', module: InterfaceAnalysis },
  { techniqueId: 'interviews', category: 'elicitation', module: Interviews },
  { techniqueId: 'observation', category: 'elicitation', module: Observation },
  { techniqueId: 'prototyping', category: 'elicitation', module: Prototyping },
  { techniqueId: 'requirements-workshops', category: 'elicitation', module: RequirementsWorkshops },
  { techniqueId: 'survey-questionnaire', category: 'elicitation', module: SurveyQuestionnaire },

  // Analysis
  { techniqueId: 'acceptance-evaluation-criteria', category: 'analysis', module: AcceptanceEvaluationCriteria },
  { techniqueId: 'business-capability-analysis', category: 'analysis', module: BusinessCapabilityAnalysis },
  { techniqueId: 'business-model-canvas', category: 'analysis', module: BusinessModelCanvas },
  { techniqueId: 'business-rules-analysis', category: 'analysis', module: BusinessRulesAnalysis },
  { techniqueId: 'data-dictionary', category: 'analysis', module: DataDictionary },
  { techniqueId: 'data-flow-diagrams', category: 'analysis', module: DataFlowDiagrams },
  { techniqueId: 'data-modeling', category: 'analysis', module: DataModeling },
  { techniqueId: 'data-mining', category: 'analysis', module: DataMining },
  { techniqueId: 'decision-analysis', category: 'analysis', module: DecisionAnalysis },
  { techniqueId: 'decision-modeling', category: 'analysis', module: DecisionModeling },
  { techniqueId: 'functional-decomposition', category: 'analysis', module: FunctionalDecomposition },
  { techniqueId: 'glossary', category: 'analysis', module: Glossary },
  { techniqueId: 'metrics-and-kpis', category: 'analysis', module: MetricsAndKPIs },
  { techniqueId: 'mind-mapping', category: 'analysis', module: MindMapping },
  { techniqueId: 'non-functional-requirements', category: 'analysis', module: NonFunctionalRequirements },
  { techniqueId: 'process-analysis', category: 'analysis', module: ProcessAnalysis },
  { techniqueId: 'process-modeling', category: 'analysis', module: ProcessModeling },
  { techniqueId: 'root-cause-analysis', category: 'analysis', module: RootCauseAnalysis },
  { techniqueId: 'scope-modeling', category: 'analysis', module: ScopeModeling },
  { techniqueId: 'sequence-diagrams', category: 'analysis', module: SequenceDiagrams },
  { techniqueId: 'state-modeling', category: 'analysis', module: StateModeling },
  { techniqueId: 'use-cases-and-scenarios', category: 'analysis', module: UseCasesAndScenarios },

  // Strategy
  { techniqueId: 'benchmarking', category: 'strategy', module: Benchmarking },
  { techniqueId: 'business-cases', category: 'strategy', module: BusinessCases },
  { techniqueId: 'financial-analysis', category: 'strategy', module: FinancialAnalysis },
  { techniqueId: 'force-field-analysis', category: 'strategy', module: ForceFieldAnalysis },
  { techniqueId: 'lessons-learned', category: 'strategy', module: LessonsLearned },
  { techniqueId: 'organizational-modelling', category: 'strategy', module: OrganizationalModelling },
  { techniqueId: 'risk-analysis-assessment', category: 'strategy', module: RiskAnalysisAssessment },
  { techniqueId: 'swot-analysis', category: 'strategy', module: SWOTAnalysis },
  { techniqueId: 'vendor-assessment', category: 'strategy', module: VendorAssessment },

  // Requirements Management
  { techniqueId: 'backlog-management', category: 'requirements-mgmt', module: BacklogManagement },
  { techniqueId: 'estimation', category: 'requirements-mgmt', module: Estimation },
  { techniqueId: 'item-tracking', category: 'requirements-mgmt', module: ItemTracking },
  { techniqueId: 'prioritization', category: 'requirements-mgmt', module: Prioritization },
  { techniqueId: 'reviews', category: 'requirements-mgmt', module: Reviews },
  { techniqueId: 'roles-and-permissions', category: 'requirements-mgmt', module: RolesAndPermissions },

  // Facilitation
  { techniqueId: 'stakeholder-list-map-personas', category: 'facilitation', module: StakeholderListMapPersonas },
  { techniqueId: 'user-stories', category: 'facilitation', module: UserStories },
  { techniqueId: 'workshops', category: 'facilitation', module: Workshops },
] as const;

// ============================================================
// LOOKUP HELPERS
// ============================================================

const REGISTRY_BY_ID: ReadonlyMap<string, BABOKTechnique> = new Map(
  TECHNIQUE_REGISTRY.map((e) => [e.techniqueId, e.module])
);

export function getTechniqueById(id: string): BABOKTechnique | undefined {
  return REGISTRY_BY_ID.get(id);
}

export function getTechniquesByCategory(
  category: TechniqueCategory
): readonly BABOKTechnique[] {
  return TECHNIQUE_REGISTRY.filter((e) => e.category === category).map((e) => e.module);
}

export const TECHNIQUE_COUNT = TECHNIQUE_REGISTRY.length; // === 49 (10+22+9+6+3, since data-mining added separately to 50 if needed)
