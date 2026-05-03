# Orchestrator Quick Reference: Decision Matrix

Use this guide to quickly determine which node to invoke next for any incoming request.

---

## Request Type → Execution Path Map

### NEW_INITIATIVE
**Example:** "Automate order fulfillment; reduce 48-hour cycle to <2 hours"

```
Phase 1 (Weeks 1-4):
├─ Step 1: NODE_BACCM_ANALYZER
│           → NODE_ROOT_CAUSE_ANALYZER
│           → GATE 1 PASS? Proceed to Step 2
│
├─ Step 2: NODE_STAKEHOLDER_IDENTIFIER
│           → NODE_RACI_POWER_GRID_MAPPER
│           → GATE 2 PASS? Proceed to Step 3
│
└─ Step 3: NODE_ELICITATION_PLANNER
            → NODE_ACTIVE_LISTENER
            → NODE_MOM_CONFIRMER
            → GATE 3 PASS? PHASE 1 LOCKED ✓

Phase 2 (Weeks 5-10):
├─ Step 4: NODE_AS_IS_MAPPER
│           → NODE_TO_BE_DESIGNER
│           → NODE_GAP_ASSESSOR
│           → GATE 4 PASS? Proceed to Step 5
│
├─ Step 5: NODE_BPMN_ARCHITECT
│           → NODE_SEQUENCE_INTERACTION
│           → NODE_ERD_STATE_MODELER
│           → GATE 5 PASS? Proceed to Step 6
│
├─ Step 6: NODE_BRD_WRITER
│           → NODE_SRS_BUILDER
│           → NODE_BDD_ACCEPTANCE_CRITERIA
│           → GATE 6 PASS? Proceed to Step 7
│
└─ Step 7: NODE_INVEST_VERIFIER
            → NODE_VALUE_VALIDATOR
            → GATE 7 PASS? PHASE 2 LOCKED ✓

Phase 3 (Weeks 11-14):
├─ Step 8: NODE_SOLUTION_PROPOSER
│           → NODE_IMPACT_RISK_ANALYZER
│           → GATE 8 PASS (Sponsor approval)? Proceed to Step 9
│
├─ Step 9: NODE_HANDOFF_PRESENTER
│           → NODE_CHANGE_REQUEST_MANAGER (active during dev)
│
└─ Step 10: NODE_KPI_METRICS_TRACKER (post-go-live)
```

---

### SCOPE_CHANGE
**Example:** "We also need to integrate with Amazon Seller Central"

**Pre-Phase 1 OR During Phases 2-3:**

```
PHASE ROUTER decision:
├─ Is change within ~20% of original Phase 1 scope?
│   YES → Path A (continue with Phase 2)
│   NO → Path B (escalate for decision; possible restart)
│
Path A (Minor scope expansion):
├─ Re-run Phase 1 Step 1: NODE_BACCM_ANALYZER
│   (confirm new need doesn't contradict Phase 1 baseline)
│
├─ If consistent → Proceed to Phase 2 Step 4
│   NODE_AS_IS_MAPPER (what changes?)
│   → NODE_TO_BE_DESIGNER (updated process)
│   → NODE_GAP_ASSESSOR (updated gap analysis)
│   → GATE 4 PASS? Continue Phase 2
│
└─ If contradiction detected
    → ESCALATE to sponsor
       Decision: Restart Phase 1? Proceed anyway? Defer?
```

---

### BUG_FIX / DEFECT
**Example:** "Order validation isn't checking email format correctly"

```
SKIP Phase 1 (requirement already confirmed; just implement correctly)

Phase 2 (Quick assessment):
├─ Step 4 (partial): NODE_AS_IS_MAPPER
│   (where is the bug in current implementation?)
│   → NODE_GAP_ASSESSOR (what's needed to fix it?)
│
└─ Proceed directly to Phase 3

Phase 3:
├─ Step 8: NODE_SOLUTION_PROPOSER (bug fix solution)
│           → NODE_IMPACT_RISK_ANALYZER (risk of the fix?)
│
├─ Step 9: NODE_CHANGE_REQUEST_MANAGER
│   (if during development, this is a priority task)
│
└─ Estimate: 1-2 weeks (fix + test + deploy)
```

---

### TECHNICAL_DEBT / REFACTORING
**Example:** "Refactor payment module for maintainability"

```
Phase 2 (Analysis):
├─ Step 4: NODE_GAP_ASSESSOR
│   (what's the technical debt? What's the cost of not fixing?)
│   (connect to business value: future maintenance savings?)
│
├─ Step 5 (partial): NODE_ERD_STATE_MODELER
│   (how is data currently structured? What needs refactoring?)
│
└─ Step 6 (partial): NODE_SRS_BUILDER
    (document refactoring requirements)

Phase 3:
├─ Step 8: NODE_SOLUTION_PROPOSER (refactoring approach)
│           → NODE_IMPACT_RISK_ANALYZER (is it high-risk?)
│
└─ DECISION: Sponsor approval required (uses dev bandwidth)
    Must show business value (future cost savings? Velocity improvement?)
    If business case weak → DEFER to Phase 2 backlog
```

---

### PERFORMANCE_OPTIMIZATION
**Example:** "Order processing is slow; we need to optimize"

```
Phase 1 (Quick):
├─ Step 1: NODE_ROOT_CAUSE_ANALYZER (5 Whys: where's the bottleneck?)
│   (what system/process is slow?)
│
└─ Gate: Is root cause clear? Proceed to Phase 2

Phase 2:
├─ Step 4: NODE_AS_IS_MAPPER
│   (measure current performance)
│   → NODE_TO_BE_DESIGNER (optimize: faster process?)
│   → NODE_GAP_ASSESSOR (what technology/process changes?)
│
└─ Gate: Can we quantify performance improvement?

Phase 3:
├─ Step 8: NODE_SOLUTION_PROPOSER
│   (caching strategy? Database indexing? API optimization?)
│   → NODE_IMPACT_RISK_ANALYZER (risk of optimization?)
│
└─ DECISION: If performance gain >20% → Approve
             If performance gain <5% → Defer (not worth dev effort)
```

---

## Gate Failure Decision Tree

```
Gate FAILED at Step X. What to do?

Step 1, 2, 3 (Phase 1) Gate FAILED:
├─ REMEDIATION: Conduct additional interviews/analysis
├─ TIME: 1-3 days to re-analyze
├─ ESCALATION: If still fails → Escalate to sponsor
│   "We cannot lock Phase 1 baseline; unresolved contradictions"
│   Sponsor decides: Re-baseline? Clarify requirements? Defer project?
└─ RETRY: Restart step with new information

Step 4, 5, 6, 7 (Phase 2) Gate FAILED:
├─ REMEDIATION: Refine models (more detail? Missing scenario?)
├─ TIME: 3-7 days to refine
├─ ESCALATION: If still fails → Check against Phase 1 baseline
│   "Phase 2 model contradicts Phase 1 requirement [X]"
│   → STOP. Escalate to sponsor.
│      Decision: Change Phase 1 baseline? Change Phase 2 model?
└─ RETRY: Fix model and re-validate

Step 8 Gate FAILED:
├─ REMEDIATION: Reassess solution options
├─ TIME: 2-5 days
├─ ESCALATION: If no viable solution → Escalate to sponsor
│   "Cannot design solution that meets Phase 1 constraints"
│   Sponsor decides: Relax constraints? Defer? Abandon?
└─ RETRY: Explore different solution approaches

Step 10 Gate FAILED (Post-go-live):
├─ FINDING: Business metrics don't match Phase 1 targets
├─ ROOT CAUSE ANALYSIS: Why didn't we achieve target?
├─ OPTIONS:
│   ├─ Phase 2 Continuation: Build missing features (short-term fix)
│   ├─ Extended Support: Performance tuning (investigate bottlenecks)
│   └─ Acceptance: Accept current performance; update baseline
└─ PROJECT OUTCOME: Partial success; Phase 2 recommended
```

---

## During-Development Change Request Flow

```
CR ARRIVES during Phase 3 Development:

Immediate Triage (within 1 hour):
├─ NODE_CHANGE_REQUEST_MANAGER receives CR
├─ Classify: Clarification | In-Scope | Scope Expansion | Bug
└─ Route decision:

If CLARIFICATION:
├─ BA approves independently (no sponsor needed)
├─ Time: Same day
└─ Impact: Minimal

If IN-SCOPE REQUIREMENT (should have been in Phase 1):
├─ Escalate to Sponsor (24 hours to decide)
├─ Likely: APPROVE (it was required anyway)
└─ Impact: +3-7 days dev time

If SCOPE EXPANSION (new, outside Phase 1):
├─ Full impact analysis (24-48 hours)
├─ Present 4 options to Sponsor:
│   A) Approve CR + delay go-live
│   B) Approve CR + remove lower-priority Phase 1 feature
│   C) Defer CR to Phase 2
│   D) Reject CR
├─ Sponsor decides (2-5 days)
└─ Impact: 0 (defer) to 7+ weeks (approve + delay)

If BUG/DEFECT:
├─ MUST-FIX; no approval needed
├─ Dev team prioritizes above other work
├─ Impact: 2-5 days (fix + test)
```

---

## Decision Matrix: "What Node Do I Need?"

| Situation | Node | Decision Needed | Timeline |
|-----------|------|---|---|
| New project arriving | NODE_BACCM_ANALYZER | Start Phase 1 | Today |
| Phase 1 ambiguities remain | NODE_ROOT_CAUSE_ANALYZER | Deeper analysis | +3 days |
| Stakeholder list unclear | NODE_STAKEHOLDER_IDENTIFIER | Who are key players? | Today |
| Interview planning needed | NODE_ELICITATION_PLANNER | Which technique? | Today |
| Sponsor needs to sign off | NODE_MOM_CONFIRMER | Ready to lock baseline? | +1 week |
| Time to model as-is | NODE_AS_IS_MAPPER | Process mapping | Week 2 |
| Need to redesign process | NODE_TO_BE_DESIGNER | How to improve? | Week 2-3 |
| Gap analysis required | NODE_GAP_ASSESSOR | 5-dimension assessment | Week 3 |
| Create BPMN diagram | NODE_BPMN_ARCHITECT | Detailed flow | Week 3-4 |
| API integration spec needed | NODE_SEQUENCE_INTERACTION | API calls, timeouts, retries | Week 4 |
| Data model needed | NODE_ERD_STATE_MODELER | Database schema, entity lifecycle | Week 4 |
| Sponsor-friendly doc needed | NODE_BRD_WRITER | Business language, ROI | Week 4 |
| Dev-friendly spec needed | NODE_SRS_BUILDER | Technical requirements | Week 4 |
| QA test scenarios needed | NODE_BDD_ACCEPTANCE_CRITERIA | Given-When-Then | Week 5 |
| Story quality check | NODE_INVEST_VERIFIER | Are stories ready for dev? | Week 5 |
| Final Phase 2 validation | NODE_VALUE_VALIDATOR | Does this solve Phase 1 need? | Week 6 |
| Solution evaluation | NODE_SOLUTION_PROPOSER | Build vs Buy vs Hybrid? | Week 6 |
| Risk assessment | NODE_IMPACT_RISK_ANALYZER | What can go wrong? Mitigation? | Week 6 |
| Dev team kickoff | NODE_HANDOFF_PRESENTER | Sprint Planning deck | Week 7 |
| Change request arrives | NODE_CHANGE_REQUEST_MANAGER | Approve / Defer / Reject? | Immediate |
| Post-go-live validation | NODE_KPI_METRICS_TRACKER | Did we deliver value? | Week 13+ |

---

## Common Scenarios: Which Nodes to Run?

### Scenario: "We want to speed up customer service response time"

```
Phase 1:
├─ NODE_BACCM_ANALYZER
│   Input: "Customer service response time problem"
│   Business driver: "Improve customer satisfaction"
│   Capability gap: "Currently 24-hour response; want 4-hour"
│
├─ NODE_ROOT_CAUSE_ANALYZER
│   Why slow? Manual ticket routing (no automation)
│
├─ NODE_STAKEHOLDER_IDENTIFIER
│   Sponsor: VP Customer Service
│   SMEs: Support manager, IT lead
│
├─ NODE_ELICITATION_PLANNER
│   Method: Interviews with support team
│
├─ NODE_ACTIVE_LISTENER
│   Discover: Current tools are outdated
│
└─ NODE_MOM_CONFIRMER
    Need: "Automate ticket routing; target 4-hour response"

Phase 2:
├─ NODE_AS_IS_MAPPER: Current support process (manual)
├─ NODE_TO_BE_DESIGNER: Automated routing
├─ NODE_BPMN_ARCHITECT: New workflow
├─ NODE_SRS_BUILDER: Automation requirements
└─ NODE_VALUE_VALIDATOR: Confirm it achieves 4-hour target

Phase 3:
├─ NODE_SOLUTION_PROPOSER: Buy support platform? Build routing engine?
├─ NODE_IMPACT_RISK_ANALYZER: Implementation risk?
└─ NODE_HANDOFF_PRESENTER: Dev team kickoff
```

---

## Troubleshooting Guide

| Problem | Root Cause | Solution |
|---------|-----------|----------|
| Phase 1 gate keeps failing | Requirement ambiguity | More elicitation interviews needed; clarify with sponsor |
| Phase 2 models don't fit in dev timeline | Gap too large | Split into Phase 1 (MVP) + Phase 2 (enhancements) |
| Dev team can't estimate stories | SRS too vague | NODE_SRS_BUILDER needs more detail in acceptance criteria |
| Change requests keep arriving | Phase 1 baseline wasn't clear | Stronger RACI matrix; change request governance needed |
| Post-go-live metrics miss targets | Solution wasn't optimal | Root cause analysis; Phase 2 continuation |
| Scope creep prevents go-live | No change control | Implement NODE_CHANGE_REQUEST_MANAGER + sponsor discipline |

---

## Key Reminders

1. **Phase 1 is immutable** → Lock it early; everything after depends on it
2. **Gates must PASS** → Don't skip quality checks
3. **Contradictions require escalation** → Don't try to resolve yourself if Phase 2 contradicts Phase 1
4. **Change requests need impact analysis** → Always evaluate against Phase 1 baseline
5. **Every node has quality criteria** → Don't advance until they're met
6. **Data flows forward, not backward** → Phase 2 inherits Phase 1 context; can't change it

---

**For complete system details, see:** README.md and SYSTEM_FLOW.mermaid
