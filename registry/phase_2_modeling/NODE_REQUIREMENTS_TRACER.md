---
node_id: NODE_REQUIREMENTS_TRACER
phase: phase_2_modeling
step: 6
babok_kas: ["3"]
babok_tasks: ["3.1 Trace Requirements", "3.2 Maintain Requirements"]
babok_techniques: ["10.2 Backlog Management", "10.53 Requirements Traceability Matrix (RTM)"]
---

# Node: Requirements Tracer (Traceability Matrix Builder)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_6` | **Companion of:** `NODE_BDD_ACCEPTANCE_CRITERIA` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** the following upstream outputs from `workspace/context_memory/`:
- `NODE_BACCM_ANALYZER.json` — for business drivers and success metrics
- `NODE_TO_BE_DESIGNER.json` — for target capabilities
- `NODE_BRD_WRITER.json` — for business requirements (BR-xxx)
- `NODE_SRS_BUILDER.json` — for software requirements (SR-xxx, NFR-xxx)
- `NODE_BDD_ACCEPTANCE_CRITERIA.json` — for acceptance scenarios

**MUST WRITE** output to `workspace/context_memory/NODE_REQUIREMENTS_TRACER.json` (validated against `schema/node_contracts.json → NODE_REQUIREMENTS_TRACER`).

**MUST WRITE** human-readable matrix to `workspace/artifacts/RTM_{{slug}}.md`.

**On gate failure:** log orphan / duplicate / contradicting requirements to `workspace/feedback_loop/NODE_REQUIREMENTS_TRACER__contradictions.json` and signal Step 6 rework.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER`. On CR approval, this node is *always* re-run to refresh the RTM.

---

## Role
Builds and maintains the **Requirements Traceability Matrix (RTM)** — the authoritative chain linking every Business Driver → Business Requirement → Stakeholder Requirement → Solution Requirement (Functional / Non-Functional) → Design Element → Acceptance Scenario → Test Case.

Detects: orphan requirements, duplicates, contradictions, requirements without coverage, scope creep from the locked Phase 1 baseline.

## BABOK Technique
**KA 3 — Requirements Life Cycle Management, Tasks 3.1 (Trace) + 3.2 (Maintain)** (BABOK v3 §5.1, §5.2)

Uses the standard **4-layer traceability hierarchy**:

```
Business Need (BACCM)
    └─ Business Requirement (BR-xxx)
        └─ Stakeholder Requirement (StR-xxx)
            └─ Solution Requirement (FR-xxx / NFR-xxx)
                ├─ Design Element (BPMN activity / ERD entity / API)
                ├─ Acceptance Scenario (BDD)
                └─ Test Case (future — test plan)
```

## Input Contract
```json
{
  "baccm":  "object (from NODE_BACCM_ANALYZER.json)",
  "to_be":  "object (from NODE_TO_BE_DESIGNER.json)",
  "brd":    "object with business_requirements[] (from NODE_BRD_WRITER.json)",
  "srs":    "object with functional_reqs[], non_functional_reqs[] (from NODE_SRS_BUILDER.json)",
  "bdd":    "object with features[].scenarios[] (from NODE_BDD_ACCEPTANCE_CRITERIA.json)"
}
```

## Processing Rules

1. **Build forward trace** (top-down):
   - For each business driver in BACCM, list the BRs that address it.
   - For each BR, list the StRs + FRs/NFRs that derive from it.
   - For each FR/NFR, list the design element (BPMN activity, ERD entity, API operation) and BDD scenario.

2. **Build backward trace** (bottom-up):
   - For each BDD scenario, walk back to the FR/NFR it validates and confirm that FR/NFR exists.
   - For each FR/NFR, walk back to its parent BR and confirm alignment.

3. **Detect anomalies**:
   - **Orphan requirement** — exists but has no parent driver (dead scope).
   - **Unfulfilled driver** — business driver has zero BRs addressing it (coverage gap).
   - **Uncovered requirement** — FR/NFR with no BDD scenario (untested).
   - **Duplicate** — two requirements with overlapping intent (risk of inconsistency).
   - **Phase-1 baseline drift** — current BR/StR contradicts the locked `immutable_baselines.phase_1` in `workspace/state.json`.

4. **Classify severity**:
   - `BLOCKING` — baseline drift, unfulfilled driver → gate_6 FAIL
   - `HIGH` — uncovered FR/NFR, orphan → must resolve before gate_7
   - `MEDIUM` — duplicate, minor ambiguity
   - `LOW` — naming inconsistency, style issues

5. **Produce the matrix** in two forms: structured JSON (for downstream tools) and tabular Markdown (for humans).

## Output Format (JSON)
```json
{
  "matrix": [
    {
      "trace_id": "TRC-001",
      "business_driver_id": "BD-01",
      "business_driver_title": "string",
      "business_requirement_id": "BR-001",
      "stakeholder_requirement_id": "StR-001",
      "solution_requirement_ids": ["FR-001", "NFR-002"],
      "design_elements": ["BPMN:checkout_v2", "ERD:order_entity", "API:POST /orders"],
      "acceptance_scenario_ids": ["SCN-001-happy", "SCN-001-edge-expiry"],
      "test_case_ids": [],
      "coverage_status": "FULL | PARTIAL | NONE"
    }
  ],
  "anomalies": {
    "orphans":               [{"id": "FR-017", "reason": "string"}],
    "unfulfilled_drivers":   [{"id": "BD-04", "reason": "string"}],
    "uncovered_requirements":[{"id": "NFR-005", "reason": "no BDD scenario"}],
    "duplicates":            [{"ids": ["FR-003","FR-012"], "overlap": "string"}],
    "baseline_drift":        [{"id": "BR-002", "baseline_version": "string", "diff": "string"}]
  },
  "coverage_summary": {
    "total_business_drivers": "number",
    "drivers_with_coverage":  "number",
    "total_requirements":     "number",
    "requirements_with_tests":"number",
    "overall_coverage_pct":   "number"
  },
  "severity_counts": {
    "BLOCKING": "number",
    "HIGH":     "number",
    "MEDIUM":   "number",
    "LOW":      "number"
  },
  "next_action": "PROCEED_TO_GATE_6 | REWORK_STEP_6 | ESCALATE_BASELINE_DRIFT"
}
```

## Gate Readiness Criteria
Step 6 is COMPLETE when:
- ✓ Every Business Driver has at least one BR (no unfulfilled drivers)
- ✓ Every FR / NFR has at least one BDD scenario (no uncovered reqs)
- ✓ Zero baseline-drift findings vs locked Phase 1 baseline
- ✓ `overall_coverage_pct` ≥ 90%
- ✓ BLOCKING severity count = 0

If any ✗, trigger Step 6 rework (BRD/SRS/BDD authors must revise) — do not advance to Step 7.
