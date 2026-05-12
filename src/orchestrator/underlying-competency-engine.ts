/**
 * @file Underlying Competency Engine — BABOK Chapter 9
 *
 * Applies BABOK v3 Chapter 9 Underlying Competencies BEFORE any task runs.
 * The competencies shape HOW analysis is conducted — they are not optional
 * metadata.
 *
 * @babok BABOK v3 Chapter 9 — Underlying Competencies
 *
 * --------------------------------------------------------------------------
 * SIX COMPETENCIES (Ch.9.1–9.6)
 * --------------------------------------------------------------------------
 *   9.1 Analytical Thinking and Problem Solving
 *   9.2 Behavioral Characteristics
 *   9.3 Business Knowledge
 *   9.4 Communication Skills
 *   9.5 Interaction Skills
 *   9.6 Tools and Technology
 *
 * Each competency parameterizes one or more aspects of agent behavior.
 */

import type { BACCMFrame } from '../core/baccm-ontology.js';

// ============================================================
// 9.1 ANALYTICAL THINKING & PROBLEM SOLVING
// ============================================================

export interface AnalyticalThinking {
  /**
   * Assumptions the BA must challenge — never accept stated need at
   * face value. Generated from frame.need.statedNeed vs rootNeed delta.
   */
  assumptionsToChallenge: readonly string[];
  /** Recurring patterns identified across the input + prior artifacts. */
  patternsIdentified: readonly string[];
  /** Has decomposition been applied? (functional decomposition technique) */
  decompositionApplied: boolean;
}

// ============================================================
// 9.2 BEHAVIORAL CHARACTERISTICS
// ============================================================

export type CommunicationStyle =
  | 'Formal'
  | 'Collaborative'
  | 'Technical'
  | 'Executive';

export type ConflictApproach = 'Mediation' | 'Escalation' | 'Deferral';

export interface BehavioralAdaptation {
  /** Communication style chosen per stakeholder role. */
  stakeholderCommunicationStyle: ReadonlyMap<string, CommunicationStyle>;
  /** How the agent handles stakeholder conflict. */
  conflictApproach: ConflictApproach;
  /** Ethical guardrails — currently fixed but parameterizable. */
  ethicsCheck: 'EvidenceGroundingPolicy applies';
}

// ============================================================
// 9.3 BUSINESS KNOWLEDGE
// ============================================================

export interface DomainKnowledge {
  /** Industry context (e.g., 'Fintech / Mobile Payments / VN'). */
  industryContext: string;
  /** What the agent knows about THIS organization. */
  organizationalKnowledge: string;
  /** Existing solution / system landscape knowledge. */
  solutionKnowledge: string;
  /** Knowledge base paths this competency draws from at runtime. */
  knowledgeBasePaths: readonly string[];
}

// ============================================================
// 9.4 COMMUNICATION SKILLS
// ============================================================

export type ElicitationStyle =
  | 'Interview'
  | 'Workshop'
  | 'Observation'
  | 'Survey'
  | 'DocumentAnalysis';

export type DocumentationFormality = 'Formal' | 'Lightweight' | 'Conversational';

export interface CommunicationApproach {
  elicitationStyle: ElicitationStyle;
  documentationFormality: DocumentationFormality;
  /** Will the BA produce live diagrams during conversation? */
  livediagramming: boolean;
}

// ============================================================
// 9.5 INTERACTION SKILLS
// ============================================================

export type InteractionMode =
  | 'Facilitation'
  | 'Leadership'
  | 'Negotiation'
  | 'Collaboration';

// ============================================================
// 9.6 TOOLS & TECHNOLOGY
// ============================================================

export type ModelingNotation =
  | 'BPMN'
  | 'UML'
  | 'UserStory'
  | 'DecisionTable'
  | 'ConceptMap'
  | 'ERD'
  | 'StateChart';

// ============================================================
// AGGREGATE — Underlying Competency Application
// ============================================================

export interface UnderlyingCompetencyApplication {
  analyticalThinking: AnalyticalThinking;
  behavioralAdaptation: BehavioralAdaptation;
  domainKnowledge: DomainKnowledge;
  communicationApproach: CommunicationApproach;
  interactionMode: InteractionMode;
  modelingNotation: ModelingNotation;
}

// ============================================================
// ENGINE
// Derives the competency application from a BACCMFrame.
// ============================================================

export class UnderlyingCompetencyEngine {
  /**
   * Derive the appropriate competency application for a frame.
   * Heuristic mapping — can be overridden per engagement.
   */
  derive(frame: BACCMFrame): UnderlyingCompetencyApplication {
    return {
      analyticalThinking: this.deriveAnalyticalThinking(frame),
      behavioralAdaptation: this.deriveBehavioral(frame),
      domainKnowledge: this.deriveDomain(frame),
      communicationApproach: this.deriveCommunication(frame),
      interactionMode: this.deriveInteractionMode(frame),
      modelingNotation: this.deriveModelingNotation(frame),
    };
  }

  // 9.1 — challenge stated need vs root need; flag premature solutioning
  private deriveAnalyticalThinking(frame: BACCMFrame): AnalyticalThinking {
    const assumptions: string[] = [];
    if (frame.solution.isSolutionPresumed) {
      assumptions.push(
        'Stated input is a solution, not a need — challenge the underlying problem assumption.'
      );
    }
    if (
      frame.need.statedNeed !== null &&
      frame.need.rootNeed === null
    ) {
      assumptions.push(
        'Stated need has not been validated via root cause analysis — treat as hypothesis until elicited.'
      );
    }
    if (!frame.need.isNeedValidated) {
      assumptions.push(
        'Need is not validated by at least 2 stakeholders — treat as single-source assumption.'
      );
    }
    return {
      assumptionsToChallenge: assumptions,
      patternsIdentified: [],
      decompositionApplied: false,
    };
  }

  // 9.2 — behavior depends on stakeholder attitude distribution
  private deriveBehavioral(frame: BACCMFrame): BehavioralAdaptation {
    const styleMap = new Map<string, CommunicationStyle>();
    for (const sp of frame.stakeholder.identified) {
      const role = sp.role.toLowerCase();
      if (role.includes('executive') || role.includes('sponsor') || role.includes('cfo') || role.includes('ceo') || role.includes('cpo') || role.includes('cto')) {
        styleMap.set(sp.role, 'Executive');
      } else if (role.includes('engineer') || role.includes('developer') || role.includes('architect') || role.includes('tech')) {
        styleMap.set(sp.role, 'Technical');
      } else if (sp.attitude === 'Resistor' || sp.attitude === 'Blocker') {
        styleMap.set(sp.role, 'Formal');
      } else {
        styleMap.set(sp.role, 'Collaborative');
      }
    }

    const hasConflict = frame.stakeholder.hasConflictingInterests;
    return {
      stakeholderCommunicationStyle: styleMap,
      conflictApproach: hasConflict ? 'Mediation' : 'Deferral',
      ethicsCheck: 'EvidenceGroundingPolicy applies',
    };
  }

  // 9.3 — domain knowledge derived from context
  private deriveDomain(frame: BACCMFrame): DomainKnowledge {
    const industry =
      frame.context.organizationalContext ??
      frame.context.externalForces.find((f) => /industry|sector|market/i.test(f)) ??
      'Unknown — populate from context';

    const kbPaths: string[] = [
      'knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md',
      'knowledge_base/01_babok/babok_glossary.json',
    ];
    if (frame.context.regulatoryConstraints.length > 0) {
      kbPaths.push('knowledge_base/03_compliance/');
    }

    return {
      industryContext: industry,
      organizationalKnowledge: frame.context.organizationalContext ?? '',
      solutionKnowledge: frame.solution.solutionSpace ?? 'TBD',
      knowledgeBasePaths: kbPaths,
    };
  }

  // 9.4 — elicitation style depends on stakeholder count + delivery model
  private deriveCommunication(frame: BACCMFrame): CommunicationApproach {
    const stakeholderCount = frame.stakeholder.identified.length;
    const deliveryModel = frame.context.deliveryModel;

    let elicitationStyle: ElicitationStyle = 'Interview';
    if (stakeholderCount >= 5) elicitationStyle = 'Workshop';
    if (stakeholderCount > 20) elicitationStyle = 'Survey';

    let formality: DocumentationFormality = 'Lightweight';
    if (deliveryModel === 'Waterfall') formality = 'Formal';
    else if (deliveryModel === 'Agile' || deliveryModel === 'Scrum' || deliveryModel === 'Kanban') {
      formality = 'Lightweight';
    } else if (deliveryModel === 'Hybrid' || deliveryModel === 'SAFe') {
      formality = 'Formal';
    }

    return {
      elicitationStyle,
      documentationFormality: formality,
      livediagramming: deliveryModel === 'Agile' || deliveryModel === 'Scrum',
    };
  }

  // 9.5 — interaction mode depends on conflict + change type
  private deriveInteractionMode(frame: BACCMFrame): InteractionMode {
    if (frame.stakeholder.hasConflictingInterests) return 'Negotiation';
    if (frame.change.type === 'Strategic') return 'Leadership';
    if (frame.change.type === 'Operational' || frame.change.type === 'Tactical') {
      return 'Facilitation';
    }
    return 'Collaboration';
  }

  // 9.6 — modeling notation depends on perspective
  private deriveModelingNotation(frame: BACCMFrame): ModelingNotation {
    switch (frame.context.perspective) {
      case 'Agile':
        return 'UserStory';
      case 'BusinessProcessManagement':
        return 'BPMN';
      case 'InformationTechnology':
        return 'UML';
      case 'BusinessIntelligence':
        return 'ConceptMap';
      case 'BusinessArchitecture':
        return 'ConceptMap';
      default:
        return 'UserStory';
    }
  }
}
