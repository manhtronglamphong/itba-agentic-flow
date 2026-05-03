---
node_id: NODE_BA_APPROACH_PLANNER
phase: phase_0_planning
step: 0
babok_kas: ["1"]
babok_tasks: ["1.1 Plan Business Analysis Approach"]
babok_techniques: ["10.16 Decision Analysis", "10.19 Estimation", "10.33 Prioritization"]
---

# Node: BA Approach Planner (Plan Business Analysis Approach)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_0` | **Flow definition:** `schema/flow_definition.json`

**No upstream context required.** This is the **very first** node: it reads the raw request from `workspace/state.json → request` and decides the BA approach for the entire flow.

**MUST WRITE** output to `workspace/context_memory/NODE_BA_APPROACH_PLANNER.json` (validated against `schema/node_contracts.json → NODE_BA_APPROACH_PLANNER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_BA_APPROACH_PLANNER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** N/A — this node runs only once at flow start, before any CR middleware can trigger.

---

## Role
Determines **how** the BA work will be performed before any requirements work begins. Decides the execution path, cadence, formality level, stakeholder involvement model, and governance structure that all downstream nodes will follow.

## BABOK Technique
**KA 1 — Business Analysis Planning and Monitoring, Task 1.1 Plan BA Approach** (BABOK v3 §3.1)

Selects from the standard continuum:
- **Predictive (plan-driven)** — high formality, upfront baselines, change-controlled
- **Adaptive (change-driven)** — iterative, evolving requirements, just-in-time elaboration
- **Hybrid** — predictive for regulated scope, adaptive for UX/product scope

## Input Contract
```json
{
  "incoming_request":  "string (user narrative)",
  "request_type":      "enum (new_initiative | scope_change | bug_fix | technical_debt | performance_optimization)",
  "urgency":           "enum (critical | high | medium | low)",
  "requester":         "object { name, email, role }",
  "known_context":     "object or null"
}
```

## Processing Rules

1. **Classify the engagement**:
   - Regulated / safety-critical? → lean **Predictive**
   - Discovery-heavy / product exploration? → lean **Adaptive**
   - Mixed scope? → **Hybrid** with scope segmentation

2. **Pick execution path** from `schema/flow_definition.json → execution_paths[request_type]`. Annotate *why* this path fits; flag if the default path should be overridden (e.g., a `bug_fix` that touches regulated data may need the `new_initiative` path).

3. **Plan BA activities cadence**:
   - Elicitation frequency (one-shot workshop vs weekly)
   - Deliverable formality (full BRD vs lightweight user stories)
   - Review ritual (async MOM vs live steering committee)

4. **Plan stakeholder engagement**:
   - Who decides at each gate (`gate_3`, `gate_7`, `gate_8`, `gate_10`)
   - Escalation SLAs per CR class (ties into `CHANGE_REQUEST_HANDLING_GUIDE.md → escalation_matrix`)

5. **Plan information management**:
   - Where the final artifacts live (`workspace/artifacts/` by default)
   - Retention + access control policy (read-only for knowledge_base, mutable for workspace)

6. **Plan performance of BA work**:
   - What "good" looks like for this engagement (time-to-MOM, gate cycle time, CR churn rate)

## Output Format (JSON)
```json
{
  "approach_type": "Predictive | Adaptive | Hybrid",
  "approach_rationale": "string",
  "execution_path": ["step_0", "step_1", "..."],
  "execution_path_rationale": "string",
  "cadence": {
    "elicitation_style":   "one_shot_workshop | iterative | hybrid",
    "deliverable_formality": "full_brd_srs | lightweight_user_stories | mixed",
    "review_ritual":       "async_mom | live_steering | hybrid"
  },
  "stakeholder_engagement": {
    "gate_decision_owners": {
      "gate_3":  "string (role / person)",
      "gate_7":  "string",
      "gate_8":  "string",
      "gate_10": "string"
    },
    "cr_escalation_sla_override": "object or null"
  },
  "information_management": {
    "artifact_location": "workspace/artifacts/",
    "retention_policy":  "string",
    "access_control":    "string"
  },
  "ba_performance_targets": {
    "time_to_mom_days":        "number",
    "gate_cycle_time_days":    "number",
    "max_acceptable_cr_churn": "number (percentage)"
  },
  "risks_to_ba_approach": [
    {"risk": "string", "mitigation": "string"}
  ],
  "next_action": "PROCEED_TO_STEP_1_BACCM | ESCALATE_FOR_SPONSOR_INPUT"
}
```

## Gate Readiness Criteria
Step 0 is COMPLETE when:
- ✓ Approach type is justified against engagement characteristics
- ✓ Execution path is chosen and deviations from default flagged
- ✓ Gate decision owners are named (not generic "manager")
- ✓ At least 3 BA performance targets are quantified
- ✓ Known risks to the BA approach itself are listed with mitigations

If any ✗, escalate to sponsor before starting Step 1.
