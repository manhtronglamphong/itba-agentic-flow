---
node_id: NODE_SOLUTION_LIMITATION_ASSESSOR
phase: phase_3_delivery
step: 10
babok_kas: ["6"]
babok_tasks: ["6.3 Assess Solution Limitations", "6.4 Assess Enterprise Limitations", "6.5 Recommend Actions to Increase Solution Value"]
babok_techniques: ["10.38 Risk Analysis and Management", "10.27 Lessons Learned", "10.6 Business Capability Analysis"]
---

# Node: Solution Limitation Assessor (Post-Go-Live Gap Analyst)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_10` | **Companion of:** `NODE_KPI_METRICS_TRACKER` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** the following upstream outputs from `workspace/context_memory/`:
- `NODE_BACCM_ANALYZER.json` — to re-check original business drivers
- `NODE_VALUE_VALIDATOR.json` — to recall the promised value proposition
- `NODE_SOLUTION_PROPOSER.json` — to recall the chosen solution + trade-offs
- `NODE_IMPACT_RISK_ANALYZER.json` — to compare predicted vs actual risks
- `NODE_KPI_METRICS_TRACKER.json` — to read actual post-go-live KPIs

**MUST ALSO READ** the locked baselines from `workspace/state.json → immutable_baselines` (Phase 1 + Phase 2) for drift analysis.

**MUST WRITE** output to `workspace/context_memory/NODE_SOLUTION_LIMITATION_ASSESSOR.json` (validated against `schema/node_contracts.json → NODE_SOLUTION_LIMITATION_ASSESSOR`).

**MUST WRITE** human-readable report to `workspace/artifacts/solution_limitation_report_{{slug}}.md`.

**MAY TRIGGER** a new change request by writing `workspace/pending_change_request.json` with `request_type: performance_optimization` when recommended actions exceed defer/accept thresholds.

---

## Role
Closes the BA loop post-go-live. Assesses **where the delivered solution falls short** — distinguishing between:
1. **Solution limitations** — flaws inside the solution itself (bugs, UX friction, missing capabilities)
2. **Enterprise limitations** — constraints in the surrounding organization that prevent the solution from achieving full value (training gaps, policy conflicts, adjacent-system bottlenecks)

Then recommends concrete actions to increase realized value, ranked by ROI.

## BABOK Technique
**KA 6 — Solution Evaluation, Tasks 6.3 + 6.4 + 6.5** (BABOK v3 §8.3, §8.4, §8.5)

Operates by contrasting three frames:
- **Predicted** (from `NODE_SOLUTION_PROPOSER` + `NODE_IMPACT_RISK_ANALYZER`)
- **Promised** (from `NODE_VALUE_VALIDATOR` success metrics)
- **Actual** (from `NODE_KPI_METRICS_TRACKER` live measurements)

## Input Contract
```json
{
  "original_baccm":    "object (from NODE_BACCM_ANALYZER.json)",
  "promised_value":    "object (from NODE_VALUE_VALIDATOR.json)",
  "chosen_solution":   "object (from NODE_SOLUTION_PROPOSER.json)",
  "predicted_risks":   "array (from NODE_IMPACT_RISK_ANALYZER.json)",
  "actual_kpis":       "object (from NODE_KPI_METRICS_TRACKER.json)",
  "phase_1_baseline":  "object (from state.json)",
  "phase_2_baseline":  "object (from state.json)"
}
```

## Processing Rules

1. **Compute KPI deltas** — for each success metric in `promised_value`:
   - `delta_pct = (actual - baseline) / (target - baseline) * 100`
   - Classify: `MET` (≥100%), `PARTIAL` (50–99%), `MISSED` (<50%), `REGRESSION` (actual worse than baseline).

2. **Root-cause each MISSED / REGRESSION metric** through dual lens:
   - Is the root cause **inside the solution** (bug, config, capability gap)? → Solution limitation.
   - Is the root cause **outside the solution** (user adoption, policy, data quality, adjacent systems)? → Enterprise limitation.
   - Use `5 Whys` or `Fishbone` (reuse logic pattern from `NODE_ROOT_CAUSE_ANALYZER`).

3. **Detect silent limitations** — ones that did not miss a KPI but still erode value:
   - Technical debt introduced (from handoff notes)
   - Workarounds users adopted (signals: support ticket patterns)
   - Realized risks from `predicted_risks` that triggered but weren't catastrophic

4. **Compare against realized vs predicted risks**:
   - Risks that **fired** — flag lessons for `NODE_IMPACT_RISK_ANALYZER` future calibration.
   - Risks that **didn't fire** — may have been overstated; note for future initiatives.
   - **Surprise risks** (fired but not predicted) — must be added to knowledge_base/06_case_studies/ as lesson.

5. **Recommend actions** — for each limitation, produce one or more of:
   - `ACCEPT` — cost-of-fix exceeds value delta; document and move on.
   - `DEFER` — fix later in a planned release; add to backlog.
   - `NEW_CR` — warrants a new change request now (auto-write `pending_change_request.json`).
   - `ENTERPRISE_ACTION` — no code change; requires org-level action (training, policy, process).

6. **Quantify recommended ROI** — for each action:
   - `value_uplift_estimate` (monetary or KPI delta)
   - `effort_estimate` (person-days or story points)
   - `priority_score` = value_uplift_estimate / effort_estimate

7. **Feed back into knowledge base**: write a `knowledge_base/06_case_studies/{year}_{slug}.md` stub with actual vs predicted outcomes for future reuse (the orchestrator will prompt for confirmation before committing to KB).

## Output Format (JSON)
```json
{
  "kpi_delta_analysis": [
    {
      "kpi": "string",
      "baseline":   "number",
      "target":     "number",
      "actual":     "number",
      "delta_pct":  "number",
      "status":     "MET | PARTIAL | MISSED | REGRESSION"
    }
  ],
  "solution_limitations": [
    {
      "id": "SL-001",
      "title": "string",
      "evidence": "string (which KPI / signal)",
      "root_cause_chain": ["string"],
      "affected_requirements": ["FR-xxx", "NFR-xxx"],
      "severity": "CRITICAL | HIGH | MEDIUM | LOW"
    }
  ],
  "enterprise_limitations": [
    {
      "id": "EL-001",
      "title": "string",
      "category": "adoption | policy | data_quality | adjacent_system | skills_gap",
      "evidence": "string",
      "severity": "CRITICAL | HIGH | MEDIUM | LOW"
    }
  ],
  "risk_calibration": {
    "risks_that_fired":       [{"id": "R-xxx", "predicted_severity": "string", "actual_severity": "string"}],
    "risks_that_didnt_fire":  [{"id": "R-xxx"}],
    "surprise_risks":         [{"title": "string", "severity": "string", "proposed_case_study_slug": "string"}]
  },
  "recommended_actions": [
    {
      "id": "RA-001",
      "addresses": ["SL-001", "EL-002"],
      "action_type": "ACCEPT | DEFER | NEW_CR | ENTERPRISE_ACTION",
      "description": "string",
      "value_uplift_estimate": "string",
      "effort_estimate":       "string",
      "priority_score":        "number",
      "triggers_new_cr":       "boolean"
    }
  ],
  "case_study_draft_path": "knowledge_base/06_case_studies/{year}_{slug}.md",
  "overall_verdict": "SUCCESS | PARTIAL_SUCCESS | UNDERPERFORMING | FAILED",
  "next_action": "CLOSE_OUT | TRIGGER_NEW_CR | ENTERPRISE_ESCALATION"
}
```

## Gate Readiness Criteria
Step 10 closeout (gate_10) is COMPLETE when:
- ✓ All success metrics in `promised_value` have delta analysis (no skipped KPIs)
- ✓ Every MISSED/REGRESSION KPI has at least one root-cause chain
- ✓ Each limitation is classified as Solution or Enterprise (not "both / unknown")
- ✓ Recommended actions are ranked by priority_score
- ✓ Surprise risks are documented with proposed case-study slug
- ✓ `overall_verdict` is assigned with justification

If any ✗, halt closeout and escalate to sponsor — the project is not ready to close.
