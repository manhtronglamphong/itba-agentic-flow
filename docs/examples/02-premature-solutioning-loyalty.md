# Example 2 — Premature Solutioning: "Build a Loyalty Points System"

This walkthrough demonstrates how the system detects premature solutioning
and redirects to need clarification.

---

## INPUT

```text
"Build a loyalty points system for our app"
```

---

## STEP 0 — Premature-Solutioning Heuristic

`detectPrematureSolutioning(rawInput)` matches the pattern
`/\bbuild (an?|the) (\w+\s){0,3}\w+\b/i` and returns:

```typescript
{ isPresumed: true, matchedPattern: '\\bbuild (an?|the)...' }
```

The constructor sets:

```typescript
solution.isSolutionPresumed = true
solution.solutionSpace      = "loyalty points system"
solution.evidence = [{
  tier: 'T3',
  source: 'baccm-frame-constructor heuristic',
  reasoningChain: [
    'Pattern match against SOLUTION_PRESUMPTION_PATTERNS',
    'Input is framed as solution proposal, not need statement'
  ],
  confidence: 'MEDIUM',
  promotedToElicitation: true,
  elicitationQuestion:
    'Why is this the right solution? What underlying problem or opportunity does it address?'
}]
```

---

## STEP 0b — KA Derivation

```typescript
recommendedKnowledgeArea: 'ElicitationAndCollaboration',
reasoning:
  "Premature solutioning detected (solution.isSolutionPresumed = true). " +
  "The stated solution is captured as Assumption. Elicit the underlying need " +
  "before any RADD work — BABOK §4 Elicitation and Collaboration."
```

The orchestrator **freezes the solution space** — the loyalty points system
is captured as `Assumption` (not `Requirement`). It is NOT yet on the
backlog or in the SRS.

---

## ORCHESTRATOR REDIRECT

```
Action 1: Capture "loyalty points system" as Assumption artifact
Action 2: Freeze solution space — do not proceed to RADD
Action 3: Redirect to Need clarification via EC-4.1 + EC-4.2
```

---

## CLARIFICATION CHAIN

```
BA: "Why do you believe a loyalty points system is the right solution?"
Sponsor: "Our retention rate dropped 12% this quarter."

→ This is now a measurable Need (not a solution request).
→ BAInformationType: BusinessNeed + MeasurableOutcome
```

---

## BACCM REFRAME

```typescript
{
  need: {
    statedNeed: "improve retention",
    rootNeed: TBD,        // via SA-6.1 + root-cause-analysis
    isNeedValidated: false
  },
  value: {
    measurableKPIs: [
      { metric: 'retention rate', baseline: '-12% this quarter', target: '<=2% next quarter' }
    ]
  },
  solution: {
    isSolutionPresumed: false,  // now reset — solution space reopened
    solutionSpace: null,
    alternatives: ['loyalty points', 'pricing review', 'UX overhaul', 'service quality']
  }
}
```

---

## NEW EXECUTION PLAN

```
1. [SA-6.1] Analyze Current State          → root-cause-analysis: why is retention dropping?
2. [SA-6.2] Define Future State            → target retention scenarios
3. [RADD-7.5] Define Design Options        → loyalty points is now ONE of 4 alternatives
4. [SA-6.4] Define Change Strategy         → after option chosen
```

**Loyalty Points System** may or may not be the right answer. Other options
(pricing, UX, service quality) remain open until evidence-grounded analysis
selects one.

---

## BACCM Quick Assessment

```
change:      (unknown change) — type:TBD, scope:TBD [Partial]
need:        improve retention — UNVALIDATED [Partial]
solution:    Premature — withheld pending need clarification
stakeholder: 2 identified [Partial]
value:       1 KPI(s) defined [Clear]
context:     Agile / Agile [Clear]
proceedDecision: Clarify First
```
