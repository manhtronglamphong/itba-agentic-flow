# Example 1 — Business Goal Input: "Reduce Customer Churn"

This walkthrough demonstrates the BACCM-first reasoning pipeline against
a stated business goal that is **not yet validated** as a need.

---

## INPUT

```text
"We need to reduce customer churn"
```

---

## STEP 0 — BACCM Frame Construction

The BACCMFrameConstructor produces an initial frame:

```typescript
{
  change:      { description: null, type: null, clarity: 'Ambiguous' },
  need:        {
    statedNeed: "reduce churn",
    rootNeed: null,
    isNeedValidated: false,
    clarity: 'Partial'
  },
  solution:    { solutionSpace: null, isSolutionPresumed: false, clarity: 'Unknown' },
  stakeholder: {
    identified: [],
    missingStakeholders: ['CX team', 'Product', 'Data'],
    clarity: 'Unknown'
  },
  value:       { measurableKPIs: [], expectedValue: null, clarity: 'Unknown' },
  context:     { deliveryModel: null, perspective: null, clarity: 'Unknown' }
}
```

## STEP 0b — Completeness Validation

```typescript
BACCMCompleteness {
  overallScore: 15%,
  unknownDimensions: [solution, stakeholder, value, context],
  canProceed: FALSE,
  clarificationsRequired: [
    { dimension: 'value',       question: "What churn rate is acceptable? Current vs target?", priority: 'Blocking' },
    { dimension: 'stakeholder', question: "Who owns churn reduction decision?",                priority: 'Blocking' },
    { dimension: 'context',     question: "What delivery model and org context?",              priority: 'Blocking' },
    { dimension: 'need',        question: "Why is churn occurring? Has RCA been done?",        priority: 'High'     }
  ]
}
```

**Result:** `proceedDecision: 'Blocked'` — clarifications surfaced to the user.

---

## AFTER CLARIFICATION

User provides:
- Current churn 12%, target 8% (12-month horizon)
- Sponsor: VP Customer Experience
- Delivery model: Scrum (Agile perspective)

Frame updates → `canProceed: true`.

---

## STEP 0c — KA Derivation

```typescript
recommendedKnowledgeArea: 'StrategyAnalysis',
reasoning:
  "Need is not validated or root need unknown. SA §6.1 Analyze Current State " +
  "(with Root Cause Analysis) must establish the validated need before " +
  "requirements work begins."
```

## STEP 3 — Execution Plan

```
1. [SA-6.1]   Analyze Current State            → techniques: root-cause-analysis, interviews, document-analysis
2. [EC-4.1]   Prepare for Elicitation          → concurrent with SA
3. [EC-4.2]   Conduct Elicitation              → after EC-4.1
4. [SA-6.2]   Define Future State              → after SA-6.1
5. [SA-6.3]   Assess Risks                     → after SA-6.1
6. [BAPM-3.1] Plan BA Approach                 → already implicit
7. [RADD-7.1] Specify Requirements (Agile)     → after SA complete + need validated
```

Iteration loop registered: `EC-4.2 → SA-6.1` (new stakeholder views may revise current state).

---

## STEP 4 — BACCM Quick Assessment (returned to user)

```
change:      reduce churn — type:Operational, scope:Product [Partial]
need:        reduce churn rate from 12% to 8% — validated [Clear]
solution:    (deferred — clarity Unknown)
stakeholder: 1 identified; 2 missing [Partial]
value:       1 KPI(s) defined [Clear]
context:     Scrum / Agile [Clear]
proceedDecision: Proceed
```

The orchestrator proceeds to invoke SA-6.1 with root-cause-analysis as the
top-ranked technique. The Loyalty Points System idea (if it surfaces later)
will be captured as `Assumption`, not `Requirement` — because the need is
churn reduction, not a specific solution.
