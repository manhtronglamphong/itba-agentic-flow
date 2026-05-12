/**
 * @file BACCM Completeness Validator
 *
 * After frame construction, validates whether analysis can proceed.
 * Generates ClarificationRequests for missing/ambiguous dimensions and
 * derives the recommended Knowledge Area from frame gaps.
 *
 * @babok BABOK v3 §2 + §3 + §6 — BACCM completeness + BA Planning + Strategy Analysis
 *
 * --------------------------------------------------------------------------
 * BLOCKING RULE
 * --------------------------------------------------------------------------
 * If ANY dimension has ClarityLevel = 'Unknown', canProceed = false.
 * The orchestrator MUST surface clarifications before any task runs.
 */

import {
  BACCM_DIMENSIONS,
  type BACCMCompleteness,
  type BACCMDimensionKey,
  type BACCMFrame,
  type ClarificationRequest,
  type ClarityLevel,
  type DimensionScores,
  type KnowledgeArea,
} from '../core/baccm-ontology.js';

// ============================================================
// SCORING — dimensional 0–100 score
// ============================================================

const CLARITY_SCORE: Record<ClarityLevel, number> = {
  Clear: 100,
  Partial: 60,
  Ambiguous: 30,
  Unknown: 0,
};

function scoreDimension(clarity: ClarityLevel): number {
  return CLARITY_SCORE[clarity];
}

// ============================================================
// CLARIFICATION GENERATION
// One generator per dimension. Each consults the frame state and
// emits zero or more ClarificationRequests.
// ============================================================

type ClarificationGenerator = (
  frame: BACCMFrame
) => readonly ClarificationRequest[];

const generateChangeClarifications: ClarificationGenerator = (frame) => {
  const out: ClarificationRequest[] = [];
  const c = frame.change;
  if (c.clarity === 'Unknown' || c.description === null) {
    out.push({
      dimension: 'change',
      question:
        'What kind of change are we making? (Strategic / Tactical / Operational / Regulatory)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §2.2 Change',
    });
  }
  if (c.impactScope === null) {
    out.push({
      dimension: 'change',
      question:
        'What is the impact scope? (Enterprise / Domain / Product / Process / System)',
      priority: 'High',
      baBookReference: 'BABOK v3 §6.4 Define Change Strategy',
    });
  }
  if (c.trigger === null) {
    out.push({
      dimension: 'change',
      question:
        'What event or decision triggered this change? (regulation, market shift, strategic decision)',
      priority: 'Medium',
      baBookReference: 'BABOK v3 §6.1 Analyze Current State',
    });
  }
  return out;
};

const generateNeedClarifications: ClarificationGenerator = (frame) => {
  const out: ClarificationRequest[] = [];
  const n = frame.need;
  if (n.clarity === 'Unknown' || (n.statedNeed === null && n.rootNeed === null)) {
    out.push({
      dimension: 'need',
      question:
        'What problem or opportunity are we addressing? (BABOK distinguishes statedNeed vs rootNeed)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §2.3 Need',
    });
  }
  if (!n.isNeedValidated) {
    out.push({
      dimension: 'need',
      question:
        'Has the need been validated with at least 2 stakeholders, or is it still an assumption?',
      priority: 'High',
      baBookReference: 'BABOK v3 §6.1.1 — validate before requirements',
    });
  }
  if (n.needType === null) {
    out.push({
      dimension: 'need',
      question:
        'Is this a Problem (something broken), Opportunity (forward-looking), Compliance (mandated), or Performance (existing solution underperforms)?',
      priority: 'Medium',
      baBookReference: 'BABOK v3 §2.3',
    });
  }
  return out;
};

const generateSolutionClarifications: ClarificationGenerator = (frame) => {
  const out: ClarificationRequest[] = [];
  const s = frame.solution;
  // Premature solutioning is itself a clarification: ask why this solution
  if (s.isSolutionPresumed) {
    out.push({
      dimension: 'solution',
      question:
        'PREMATURE SOLUTIONING detected. Why is this the right solution? What underlying need does it address? (The solution is captured as Assumption, not Requirement.)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §2.4 — Solution must satisfy Need in Context',
    });
  }
  if (s.constraints.length === 0 && frame.context.regulatoryConstraints.length > 0) {
    out.push({
      dimension: 'solution',
      question:
        'What constraints does the solution face? (Regulatory constraints exist in Context but are not yet reflected in Solution.constraints.)',
      priority: 'High',
      baBookReference: 'BABOK v3 §6.4',
    });
  }
  return out;
};

const generateStakeholderClarifications: ClarificationGenerator = (frame) => {
  const out: ClarificationRequest[] = [];
  const s = frame.stakeholder;
  if (s.clarity === 'Unknown' || s.identified.length === 0) {
    out.push({
      dimension: 'stakeholder',
      question:
        'Who has a relationship to the change, need, or solution? (Need at least beneficiary + decision authority + enabler.)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §2.5 + §3.2 Plan Stakeholder Engagement',
    });
  }
  if (s.decisionAuthority === null) {
    out.push({
      dimension: 'stakeholder',
      question:
        'Who can approve the change? (Gate sign-off requires explicit decision authority.)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §3.3 Plan BA Governance',
    });
  }
  if (s.missingStakeholders.length > 0) {
    out.push({
      dimension: 'stakeholder',
      question: `Have these stakeholders been engaged: ${s.missingStakeholders.join(', ')}?`,
      priority: 'High',
      baBookReference: 'BABOK v3 §4 Elicitation and Collaboration',
    });
  }
  return out;
};

const generateValueClarifications: ClarificationGenerator = (frame) => {
  const out: ClarificationRequest[] = [];
  const v = frame.value;
  if (v.measurableKPIs.length === 0) {
    out.push({
      dimension: 'value',
      question:
        'What measurable value does this change deliver? (Need at least 1 KPI with baseline + target + measurement method. Without KPIs, Solution Evaluation is impossible later.)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §2.6 + §8.1 Measure Solution Performance',
    });
  } else {
    for (const kpi of v.measurableKPIs) {
      if (kpi.target === null || kpi.target === '' || kpi.target === 'TBD') {
        out.push({
          dimension: 'value',
          question: `KPI '${kpi.metric}' has no target. What's the 12-month target with measurement method?`,
          priority: 'High',
          baBookReference: 'BABOK v3 §6.1.2 — quantify value',
        });
      }
    }
  }
  if (v.valuePerStakeholder.size === 0) {
    out.push({
      dimension: 'value',
      question:
        'Value differs per stakeholder group. Who benefits how? (Value is relative, not absolute — BABOK §2.6.)',
      priority: 'Medium',
      baBookReference: 'BABOK v3 §2.6',
    });
  }
  return out;
};

const generateContextClarifications: ClarificationGenerator = (frame) => {
  const out: ClarificationRequest[] = [];
  const c = frame.context;
  if (c.deliveryModel === null) {
    out.push({
      dimension: 'context',
      question:
        'What delivery model is the team using? (Agile / Waterfall / Hybrid / Scrum / SAFe — drives cadence and formality.)',
      priority: 'Blocking',
      baBookReference: 'BABOK v3 §3.1 Plan BA Approach',
    });
  }
  if (c.perspective === null) {
    out.push({
      dimension: 'context',
      question:
        'What BABOK perspective applies? (Agile / IT / BPM / BI / BusinessArchitecture — drives artifact format and terminology.)',
      priority: 'High',
      baBookReference: 'BABOK v3 Chapter 10 Perspectives',
    });
  }
  if (
    c.regulatoryConstraints.length === 0 &&
    c.technicalConstraints.length === 0 &&
    c.externalForces.length === 0
  ) {
    out.push({
      dimension: 'context',
      question:
        'What external context (regulation, market, technology) shapes this change?',
      priority: 'Medium',
      baBookReference: 'BABOK v3 §2.7',
    });
  }
  return out;
};

const CLARIFICATION_GENERATORS: Record<BACCMDimensionKey, ClarificationGenerator> = {
  change: generateChangeClarifications,
  need: generateNeedClarifications,
  solution: generateSolutionClarifications,
  stakeholder: generateStakeholderClarifications,
  value: generateValueClarifications,
  context: generateContextClarifications,
};

// ============================================================
// KA RECOMMENDATION
// Derive the recommended Knowledge Area from frame gaps.
// Decision tree mirrors the BACCM-to-KA logic in the prompt.
// ============================================================

interface KARecommendation {
  ka: KnowledgeArea;
  reasoning: string;
}

export function deriveRecommendedKA(frame: BACCMFrame): KARecommendation {
  // 1) Context controls planning first
  if (frame.context.deliveryModel === null || frame.context.clarity === 'Unknown') {
    return {
      ka: 'BusinessAnalysisPlanningAndMonitoring',
      reasoning:
        'Context (delivery model and perspective) is undefined. Cannot plan analysis work without understanding context — BABOK §3.1 Plan BA Approach must run first.',
    };
  }

  // 2) Premature solutioning — redirect to elicitation
  if (frame.solution.isSolutionPresumed) {
    return {
      ka: 'ElicitationAndCollaboration',
      reasoning:
        'Premature solutioning detected (solution.isSolutionPresumed = true). The stated solution is captured as Assumption. Elicit the underlying need before any RADD work — BABOK §4 Elicitation and Collaboration.',
    };
  }

  // 3) Need controls strategy entry
  if (frame.need.rootNeed === null || !frame.need.isNeedValidated) {
    return {
      ka: 'StrategyAnalysis',
      reasoning:
        'Need is not validated or root need unknown. SA §6.1 Analyze Current State (with Root Cause Analysis) must establish the validated need before requirements work begins.',
    };
  }

  // 4) Value gate — KPIs required before SA can finish
  if (frame.value.measurableKPIs.length === 0) {
    return {
      ka: 'StrategyAnalysis',
      reasoning:
        'Value dimension has no measurable KPIs. SA must define the KPI framework before any Strategy Analysis task is considered complete — without KPIs, Solution Evaluation §8 is impossible later.',
    };
  }

  // 5) Stakeholder gaps — elicitation concurrently
  if (
    frame.stakeholder.missingStakeholders.length > 0 ||
    frame.stakeholder.clarity === 'Partial' ||
    frame.stakeholder.clarity === 'Ambiguous'
  ) {
    return {
      ka: 'ElicitationAndCollaboration',
      reasoning:
        'Stakeholder dimension has gaps. Run E&C concurrently with any other KA until stakeholder set is stable — BABOK §4.',
    };
  }

  // 6) Change scope undefined — Strategy Analysis
  if (frame.change.impactScope === null) {
    return {
      ka: 'StrategyAnalysis',
      reasoning:
        'Change impact scope is undefined. SA §6.4 Define Change Strategy must establish scope boundary.',
    };
  }

  // 7) All dimensions ≥ Partial AND need validated → RADD available
  return {
    ka: 'RequirementsAnalysisAndDesignDefinition',
    reasoning:
      'All BACCM dimensions are at least Partial and need is validated. RADD §7 can begin specifying and modeling requirements. RLCM §5 runs concurrently for traceability.',
  };
}

// ============================================================
// MAIN VALIDATOR
// ============================================================

export class BACCMCompletenessValidator {
  /**
   * Validate a BACCM frame, producing a completeness assessment with
   * clarifications and KA recommendation.
   */
  validate(frame: BACCMFrame): BACCMCompleteness {
    const dimensionScores = this.computeDimensionScores(frame);
    const overallScore = this.computeOverallScore(dimensionScores);

    const ambiguousDimensions: BACCMDimensionKey[] = [];
    const unknownDimensions: BACCMDimensionKey[] = [];

    for (const dim of BACCM_DIMENSIONS) {
      const clarity = frame[dim].clarity;
      if (clarity === 'Ambiguous') ambiguousDimensions.push(dim);
      if (clarity === 'Unknown') unknownDimensions.push(dim);
    }

    // Gather clarifications from every dimension
    const clarifications: ClarificationRequest[] = [];
    for (const dim of BACCM_DIMENSIONS) {
      const gen = CLARIFICATION_GENERATORS[dim];
      clarifications.push(...gen(frame));
    }

    // canProceed = false if ANY dimension is Unknown OR any Blocking clarification exists
    const hasBlockingClarification = clarifications.some(
      (c) => c.priority === 'Blocking'
    );
    const canProceed = unknownDimensions.length === 0 && !hasBlockingClarification;

    const { ka, reasoning } = deriveRecommendedKA(frame);

    return {
      frame,
      overallScore,
      dimensionScores,
      ambiguousDimensions,
      unknownDimensions,
      canProceed,
      clarificationsRequired: clarifications,
      recommendedKnowledgeArea: ka,
      reasoning,
    };
  }

  private computeDimensionScores(frame: BACCMFrame): DimensionScores {
    return {
      change: scoreDimension(frame.change.clarity),
      need: scoreDimension(frame.need.clarity),
      solution: scoreDimension(frame.solution.clarity),
      stakeholder: scoreDimension(frame.stakeholder.clarity),
      value: scoreDimension(frame.value.clarity),
      context: scoreDimension(frame.context.clarity),
    };
  }

  private computeOverallScore(scores: DimensionScores): number {
    const sum =
      scores.change +
      scores.need +
      scores.solution +
      scores.stakeholder +
      scores.value +
      scores.context;
    return Math.round(sum / 6);
  }
}
