# Senior ITBA Digital Twin: Hierarchical Agent Swarm System

## System Overview

This is a **production-grade, ultra-granular hierarchical agentic workflow** for IT Business Analysis (ITBA). The system replicates the exact analytical mindset of a Senior IT Business Analyst through a swarm of specialized sub-agents organized in 3 phases, 7 steps, and 20 specialized nodes.

**Core Principle:** Every analytical task is decomposed into a single, highly specialized node. Each node has:
- A specific BABOK v3 technique
- Input format contract (what it receives)
- Processing rules (how it operates)
- Strict output format (what it produces)
- Quality gate criteria (how to know when it's done)

---

## System Architecture

```
Root/
├── orchestrator/
│   ├── BRAIN_ORCHESTRATOR.md          (Master router; sequential thinking)
│   └── PHASE_ROUTER.md                 (State manager between phases)
│
├── phase_1_initiation_elicitation/     (Input → Confirmed Need + Stakeholders)
│   ├── step_1_context_need/
│   │   ├── NODE_BACCM_ANALYZER.md           (Business context)
│   │   └── NODE_ROOT_CAUSE_ANALYZER.md      (5 Whys, Fishbone)
│   ├── step_2_stakeholders/
│   │   ├── NODE_STAKEHOLDER_IDENTIFIER.md   (Sponsor, SME, End-User mapping)
│   │   └── NODE_RACI_POWER_GRID_MAPPER.md   (Decision authority, engagement)
│   └── step_3_elicitation/
│       ├── NODE_ELICITATION_PLANNER.md      (Interview, Workshop, Observation selection)
│       ├── NODE_ACTIVE_LISTENER.md          (Conduct sessions, probe)
│       └── NODE_MOM_CONFIRMER.md            (Synthesize, sponsor sign-off; LOCK baseline)
│
├── phase_2_analysis_modeling/           (Need → Models & Requirements)
│   ├── step_4_gap_analysis/
│   │   ├── NODE_AS_IS_MAPPER.md              (Current state, pain points)
│   │   ├── NODE_TO_BE_DESIGNER.md            (Desired state, redesign)
│   │   └── NODE_GAP_ASSESSOR.md              (5-dimension gap: Process, Tech, Skills, Org, Data)
│   ├── step_5_requirement_modeling/
│   │   ├── NODE_BPMN_ARCHITECT.md            (Business Process diagrams)
│   │   ├── NODE_SEQUENCE_INTERACTION.md      (API flows, Use Cases)
│   │   └── NODE_ERD_STATE_MODELER.md         (Data structure, entity lifecycle)
│   ├── step_6_documentation/
│   │   ├── NODE_BRD_WRITER.md                (Business Requirements Document)
│   │   ├── NODE_SRS_BUILDER.md               (Software Requirements Spec)
│   │   └── NODE_BDD_ACCEPTANCE_CRITERIA.md   (Given-When-Then scenarios)
│   └── step_7_verification_validation/
│       ├── NODE_INVEST_VERIFIER.md           (Story quality check)
│       └── NODE_VALUE_VALIDATOR.md           (Phase 1 ↔ Phase 2 alignment; LOCK baseline)
│
├── phase_3_solution_handoff/            (Models → Delivery & Metrics)
│   ├── step_8_solution_assessment/
│   │   ├── NODE_SOLUTION_PROPOSER.md         (Build vs Buy vs Hybrid)
│   │   └── NODE_IMPACT_RISK_ANALYZER.md      (Risk profile, mitigation)
│   ├── step_9_execution_support/
│   │   ├── NODE_HANDOFF_PRESENTER.md         (Sprint Planning materials)
│   │   └── NODE_CHANGE_REQUEST_MANAGER.md    (Ongoing scope control)
│   └── step_10_performance_evaluation/
│       └── NODE_KPI_METRICS_TRACKER.md       (Post-live metrics vs Phase 1 targets)
│
├── SYSTEM_FLOW.mermaid                  (Visual system flow; all paths)
├── CHANGE_REQUEST_HANDLING_GUIDE.md     (CR process during execution)
└── README.md                            (This file)
```

---

## How It Works: The 10-Step Process

### Phase 1: Initiation & Elicitation (Steps 1-3)
**Goal:** Confirm business need, identify stakeholders, lock immutable baseline

**Steps:**
1. **Context & Need (Step 1):** BACCM analysis + Root cause analysis
2. **Stakeholders (Step 2):** Stakeholder mapping + RACI matrix
3. **Elicitation (Step 3):** Interview planning → Active listening → Minutes of Meeting (sponsor sign-off)

**Output:** Phase 1 Immutable Baseline (MOM locked; cannot change without formal change control)

### Phase 2: Analysis & Modeling (Steps 4-7)
**Goal:** Design solution; document all requirements and models

**Steps:**
4. **Gap Analysis (Step 4):** As-Is → To-Be → Gap quantification
5. **Requirement Modeling (Step 5):** BPMN diagrams + Sequence/API specs + ERD + State machines
6. **Documentation (Step 6):** BRD (sponsor-friendly) + SRS (dev-friendly) + BDD (QA-friendly)
7. **Verification (Step 7):** INVEST criteria check + Phase 1↔Phase 2 alignment validation; LOCK baseline

**Output:** Phase 2 Immutable Baseline (all models finalized; cannot change without sponsor approval)

### Phase 3: Solution & Handoff (Steps 8-10)
**Goal:** Recommend solution; support execution; validate delivery

**Steps:**
8. **Solution Assessment (Step 8):** Build vs Buy vs Hybrid analysis + risk profile
9. **Execution Support (Step 9):** Sprint planning materials + Change request governance
10. **Performance Evaluation (Step 10):** Post-live KPI tracking vs Phase 1 success metrics

**Output:** Project closure (business value delivered) OR Phase 2 continuation (remediation)

---

## Orchestration Logic: How the Brain Routes Tasks

### Sequential Thinking Decision Engine

The BRAIN_ORCHESTRATOR uses sequential reasoning to determine:

1. **Request Type:** What kind of task is this?
   - NEW_INITIATIVE (full Phases 1→2→3)
   - SCOPE_CHANGE (Phase 1 Step 1 + Phase 2 remodel)
   - BUG_FIX (Phase 2 Step 4 + Phase 3 Step 8)
   - TECHNICAL_DEBT (Phase 2 Steps 4-6 + Phase 3 Step 8)
   - PERFORMANCE_OPTIMIZATION (Phase 1 RCA + Phase 2 Step 4 + Phase 3 Step 8)

2. **Execution Path:** Which nodes must run?
   - Can any phases be skipped? (Bug fix doesn't need Phase 1 elicitation)
   - Are there dependencies? (Phase 2 only runs after Phase 1 is locked)

3. **Data Flow:** What context must be threaded forward?
   - Phase 1 immutable baseline → all Phase 2 & 3 nodes
   - Phase 2 immutable baseline → all Phase 3 nodes
   - No downstream node contradicts upstream baseline (validation rule)

4. **Escalation:** When to ask human BA?
   - Predecessor node fails (invalid output format)
   - Contradiction detected with immutable baseline
   - Ambiguity in request classification

### Gate System (Quality Control)

Each phase has gates that must PASS before advancing:

| Phase | Gate | Criteria |
|-------|------|----------|
| Phase 1 Gate 1 | End of Step 1 | BACCM + RCA complete, no ambiguities |
| Phase 1 Gate 2 | End of Step 2 | RACI matrix complete, decision authority clear |
| Phase 1 Gate 3 | End of Step 3 | MOM signed by sponsor (baseline LOCKED) |
| Phase 2 Gate 4 | End of Step 4 | As-Is/To-Be gap quantified, realistic |
| Phase 2 Gate 5 | End of Step 5 | All diagrams complete, dev-reviewable |
| Phase 2 Gate 6 | End of Step 6 | BRD/SRS/BDD complete, peer-reviewed |
| Phase 2 Gate 7 | End of Step 7 | INVEST ≥90% pass, Phase 1 alignment confirmed (baseline LOCKED) |
| Phase 3 Gate 8 | End of Step 8 | Solution options + risk profile, sponsor approved |
| Phase 3 Gate 10 | Post-go-live | KPIs ≥75% pass, business value realized |

**If Gate FAILS:**
- Remediate the failing step
- Retry gate validation
- If still failing, escalate to human stakeholder

---

## Data Flow & Immutability Rules

### Phase 1 Immutable Baseline
Once Phase 1 is LOCKED (MOM signed):
- **Confirmed Business Need:** Cannot be changed
- **Confirmed Stakeholder List:** Cannot be expanded without escalation
- **Confirmed Success Metrics:** Cannot be altered
- **RACI Matrix:** Locked (who can approve what)

**Consequence:** Every Phase 2 model must align with Phase 1 baseline. If Phase 2 finds a contradiction, STOP and escalate to sponsor.

### Phase 2 Immutable Baseline
Once Phase 2 is LOCKED (models finalized):
- **As-Is/To-Be Process:** Designs finalized
- **BPMN/ERD/Sequence Diagrams:** Finalized (peer-reviewed)
- **All Requirements (BRD/SRS/BDD):** Documented and validated
- **INVEST Verification:** ≥90% of stories pass

**Consequence:** Phase 3 cannot request Phase 2 re-work (unless change control invoked). All Phase 3 decisions are based on locked Phase 2 models.

---

## How to Use This System

### As a BA, you would:

1. **Receive an incoming request**
   - Example: "We need to automate our order fulfillment process"

2. **Brief the BRAIN_ORCHESTRATOR**
   ```
   incoming_request = "Automate order fulfillment"
   request_type = "new_initiative"
   urgency = "high"
   ```

3. **The Brain classifies the request**
   - Type: NEW_INITIATIVE → Execute full Phases 1→2→3
   - Path: Start Phase 1 Step 1 (NODE_BACCM_ANALYZER)

4. **Execute each node in sequence**
   - Node receives input from prior node
   - Node processes using specified BABOK technique
   - Node outputs structured JSON
   - Phase Router validates output
   - If PASS, advance to next node
   - If FAIL, remediate or escalate

5. **At each gate, decision required**
   - Gate PASS: Advance to next step
   - Gate FAIL: Remediate and retry
   - Gate ESCALATE: Human approval needed

6. **Phase 1 locked** → Baseline immutable; proceed to Phase 2
7. **Phase 2 locked** → Models finalized; proceed to Phase 3
8. **Phase 3 complete** → Solution recommended; dev team executes
9. **Post-go-live** → KPI tracker validates business value

---

## Key Files to Review

| File | Purpose |
|------|---------|
| `SYSTEM_FLOW.mermaid` | Visual overview of all 10 steps and decision points |
| `orchestrator/BRAIN_ORCHESTRATOR.md` | How requests are routed and classified |
| `orchestrator/PHASE_ROUTER.md` | How state flows between phases |
| `CHANGE_REQUEST_HANDLING_GUIDE.md` | How to manage scope changes mid-flow |
| `phase_1_initiation_elicitation/step_1_context_need/NODE_BACCM_ANALYZER.md` | First node to execute for new initiatives |
| `phase_2_analysis_modeling/step_7_verification_validation/NODE_VALUE_VALIDATOR.md` | Final Phase 2 validation before locking baseline |

---

## MCP Integration (Claude Desktop Pro)

To integrate this system with Claude Desktop Pro:

1. **Configure MCP in settings.json:**
   ```json
   {
     "mcpServers": {
       "filesystem": {
         "command": "bash",
         "args": ["read", "orchestrator/"]
       }
     }
   }
   ```

2. **Use Claude Code to:**
   - Read Phase 1 baseline (MOM) and thread into Phase 2 models
   - Generate BPMN/ERD diagrams as .mermaid files
   - Output BRD/SRS as .md or .docx files
   - Track change requests in a Change Control Register

3. **Orchestrator hooks (future enhancement):**
   - Before Phase 2 starts: Validate Phase 1 immutable baseline is accessible
   - After Phase 2 gates: Auto-check all requirements traced to Phase 1
   - During Phase 3: Flag any unresolved risks from Step 8

---

## Execution Examples

### Example 1: New Initiative (Order Fulfillment Automation)
```
REQUEST: "Automate order fulfillment; reduce 48-hour cycle to <2 hours"
CLASSIFICATION: new_initiative
PATH: Phase 1 (Steps 1→2→3) → Phase 2 (Steps 4→5→6→7) → Phase 3 (Steps 8→9→10)
EXECUTION TIME: ~3-4 months (Phase 1: 4 weeks, Phase 2: 4-6 weeks, Phase 3: 2-4 weeks)
```

### Example 2: Scope Change (Add Amazon Integration)
```
REQUEST: "We also need to integrate with Amazon Seller Central"
CLASSIFICATION: scope_change (if outside Phase 1 scope)
PATH: Phase 1 Step 1 (re-validate need) → Phase 2 (re-model gap) → Phase 3 (assess impact)
DECISION: Sponsor decides: Extend timeline? Remove lower-priority feature? Defer to Phase 2?
```

### Example 3: Bug Fix (Validation Logic)
```
REQUEST: "Order validation isn't checking email format correctly"
CLASSIFICATION: bug_fix
PATH: Skip Phase 1 → Phase 2 Step 4 (map current state) → Phase 3 Step 8 (assess solution)
EXECUTION TIME: ~1 week (identify fix, develop, test, deploy)
```

### Example 4: Change Request During Development
```
REQUEST (CR-045): "Add customer-facing order tracking dashboard"
CLASSIFICATION: scope_expansion (new, outside Phase 1 scope)
ANALYSIS: +7 weeks effort, delays go-live from July 15 to Sept 2
DECISION OPTIONS: Approve + delay | Approve + remove feature | Defer to Phase 2 | Reject
SPONSOR DECIDES: Defer to Phase 2 (Phase 1 on time; portal ships Aug 1)
```

---

## Technical Notes for Integration

### How Each Node Receives Input
```
Node X:
  input = {
    immutable_phase_1_baseline: <reference to Phase 1 MOM if post-Phase 1>,
    predecessor_output: <output from Node X-1>,
    confirmed_requirements: <array of req IDs from Phase 1>,
    current_project_state: <timeline, budget, risks as of now>
  }
```

### How Each Node Produces Output
```
Node X outputs JSON:
  {
    node_id: "NODE_X",
    execution_timestamp: "ISO 8601",
    input_validation: {
      all_required_fields_present: boolean,
      contradictions_with_phase_1: [array or null]
    },
    analysis: { ... node-specific analysis ... },
    next_action: "PROCEED_TO_NODE_Y | ESCALATE | GATE_PASS",
    quality_gate_result: { ... gate criteria checklist ... }
  }
```

### Logging & Audit Trail
Every node execution is logged:
- Input received (timestamp, source)
- Processing time
- Output generated
- Gate status (PASS/FAIL)
- Any escalations or decisions

---

## Support & Maintenance

**To add a new node:**
1. Identify which step it belongs to (e.g., Phase 2 Step 5)
2. Create folder if needed
3. Write `.md` system prompt with: Input Contract, Processing Rules, Output Format, Quality Gate
4. Register in PHASE_ROUTER routing logic
5. Update SYSTEM_FLOW.mermaid diagram

**To modify routing logic:**
1. Edit `orchestrator/BRAIN_ORCHESTRATOR.md` (classification rules)
2. Edit `orchestrator/PHASE_ROUTER.md` (state transitions)
3. Update SYSTEM_FLOW.mermaid diagram

**To handle new request types:**
1. Add type to `request_type` enum in BRAIN_ORCHESTRATOR
2. Define execution path (which steps to run, which to skip)
3. Document in execution examples

---

## Success Criteria

This system is successful when:
- ✅ Phase 1 immutable baseline prevents scope creep (changes require formal CR)
- ✅ Phase 2 models are testable & reviewable by dev team
- ✅ BDD acceptance criteria enable automated testing
- ✅ Post-go-live metrics validate that business value was delivered
- ✅ Change requests are evaluated against Phase 1 baseline (not approved ad-hoc)
- ✅ Every decision is traceable (who decided what, when, why)

---

## Next Steps

1. **Read** `SYSTEM_FLOW.mermaid` to visualize the full process
2. **Review** `orchestrator/BRAIN_ORCHESTRATOR.md` to understand routing logic
3. **Start with** Phase 1 Step 1 (NODE_BACCM_ANALYZER) for your first project
4. **Reference** `CHANGE_REQUEST_HANDLING_GUIDE.md` when CRs arrive
5. **Use** `NODE_KPI_METRICS_TRACKER.md` to validate success post-go-live

---

**System Version:** 1.0 (Hierarchical Agent Swarm, 10 Steps, 20 Nodes)  
**BABOK v3 Certified**  
**Last Updated:** 2026-04-23
