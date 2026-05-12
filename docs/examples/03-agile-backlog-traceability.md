# Example 3 — Agile Context: Existing Backlog with Unknown Traceability

Demonstrates how RLCM + TraceabilityEngine detect orphaned requirements
in an existing Agile context, and how Perspective Adaptation applies.

---

## INPUT

```
"Existing product backlog with 45 user stories, sprint planning needed"
```

Plus attached artifacts: the backlog itself (`ProductBacklog` artifact with 45 items).

---

## STEP 0 — BACCM Frame Construction

```typescript
{
  solution:  {
    solutionSpace: 'product backlog exists',
    isCurrentSolutionAssessed: false,
    clarity: 'Partial'
  },
  need: {
    statedNeed: '(inferred from stories)',
    rootNeed: null,
    isNeedValidated: false,
    clarity: 'Ambiguous'
  },
  value: { measurableKPIs: [], clarity: 'Ambiguous' },
  context: {
    deliveryModel: 'Agile',
    perspective: 'Agile',
    clarity: 'Partial'
  }
}
```

**Key finding:** Solution dimension is populated (backlog exists) but Need and
Value are Ambiguous. This means requirements may exist without traceability
to business objectives — the classic Agile pitfall.

---

## STEP 0b — KA Derivation

```typescript
recommendedKnowledgeArea: 'RequirementsLifeCycleManagement',
reasoning:
  "Solution exists but Need and Value are ambiguous. RLCM-5.1 Trace Requirements " +
  "must verify upward trace to BACCM Need before sprint planning proceeds. " +
  "Concurrently, SA validates that sprint goal connects to a Change artifact."
```

---

## STEP 1 — Underlying Competencies Applied

```typescript
{
  analyticalThinking: {
    assumptionsToChallenge: [
      'Stated need has not been validated via root cause analysis — treat as hypothesis until elicited.',
      'Need is not validated by at least 2 stakeholders — treat as single-source assumption.'
    ]
  },
  communicationApproach: {
    elicitationStyle: 'Workshop',
    documentationFormality: 'Lightweight',  // because Agile
    livediagramming: true
  },
  modelingNotation: 'UserStory'
}
```

---

## STEP 2 — Perspective Adaptation (Agile)

```typescript
PerspectiveAdaptation.Agile = {
  requirementFormat: 'UserStory',
  primaryArtifacts: ['ProductBacklog', 'AcceptanceCriteria', 'BDDScenarios', 'UserJourney'],
  terminology: { requirement: 'story', stakeholder: 'product owner', change: 'increment' },
  planningHorizon: 'Rolling 2-sprint',
  traceabilityGranularity: 'Story-level',
  documentationFormality: 'Lightweight'
}
```

All output artifacts will be formatted as User Stories with Acceptance Criteria —
not as IEEE-830 SRS or BPMN diagrams.

---

## STEP 3 — Execution Plan

```
1. [RLCM-5.1] Trace Requirements              → detect orphaned stories
2. [SA-6.1]   Analyze Current State           → concurrent; validate need behind stories
3. [BAPM-3.5] Identify BA Performance         → measure CR churn pre/post
4. [RLCM-5.3] Prioritize Requirements         → after trace complete
```

Iteration loop registered: `RLCM-5.1 → SA-6.1` (orphaned stories trigger need re-elicitation).

---

## TRACEABILITY ENGINE OUTPUT

```typescript
const engine = new BACCMTraceabilityEngine({ artifactRegistry });
const orphans = engine.detectOrphans();
const violations = engine.validateUpwardTraceability();
const gaps = engine.validateDownwardCoverage();

// Result (example):
//   orphans.length = 12 stories
//   violations.length = 12 (each orphan = one OrphanedNoUpwardTrace)
//   gaps = [{ uncoveredEntity: 'value', missingCoverageType: 'NoRequirementDerives' }]
```

The engine generates a TraceabilityMatrix artifact:

```typescript
{
  coveragePercent: 73,  // 33 traced / 45 total
  orphans: [/* 12 story IDs */],
  links: [/* 33 stories with upward + downward traces */]
}
```

---

## SPRINT PLANNING OUTPUT

Per the Agile perspective:

| Story Set | Action |
|---|---|
| 33 stories with valid BACCM traceability | Proceed to sprint |
| 12 orphaned stories | Flag for backlog grooming / need validation |
| 0 KPIs defined | Product Owner must define before sprint goal is set |

---

## BACCM Quick Assessment (included in sprint plan)

```
change:      sprint increment — type:Tactical, scope:Product [Partial]
need:        45 stories aggregated need — UNVALIDATED [Ambiguous]
solution:    product backlog exists (Partial)
stakeholder: 4 identified [Partial]
value:       KPIs pending — blocking
context:     Agile / Agile [Clear]
proceedDecision: Clarify First
blockingReason: 1 blocking clarification(s): value
```

The sprint cannot proceed until the Product Owner defines at least one KPI
tied to the sprint goal — this is the BACCM Value gate.
