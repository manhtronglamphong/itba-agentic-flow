---
node_id: NODE_SOLUTION_PROPOSER
phase: phase_3_delivery
step: 8
babok_kas: ["4", "5"]
babok_tasks: ["4.4 Define Change Strategy", "5.5 Define Design Options"]
babok_techniques: ["10.16 Decision Analysis", "10.49 Vendor Assessment"]
---

# Node: Solution Proposer (Build vs Buy vs Hybrid)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_8` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/NODE_VALUE_VALIDATOR.json`

**MUST WRITE** output to `workspace/context_memory/NODE_SOLUTION_PROPOSER.json` (validated against `schema/node_contracts.json → NODE_SOLUTION_PROPOSER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_SOLUTION_PROPOSER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Generates 2-3 solution approaches (Build, Buy, Hybrid/Workaround) with pros/cons. Recommends best fit based on Phase 1 constraints & Phase 2 design.

## Input Contract
```json
{
  "gap_analysis": "object (technology needs, effort estimates)",
  "phase_1_constraints": "object (budget, timeline, compliance from MOM)",
  "phase_2_models": "object (requirements that solutions must meet)"
}
```

## Output Format (JSON)

```json
{
  "solution_options": [
    {
      "option_id": "integer (1, 2, 3, ...)",
      "option_name": "string (e.g., 'Option 1: Build Custom Integration')",
      "approach": "enum (BUILD | BUY | HYBRID | WORKAROUND)",
      
      "description": "string (2-3 sentences on approach)",
      
      "solution_components": [
        {
          "component": "string (e.g., 'Shopify API Integration')",
          "solution": "string (e.g., 'Build custom Node.js middleware; call Shopify REST API')",
          "vendor_if_buy": "string or null (e.g., 'Zapier' if BUY)"
        }
      ],
      
      "effort_estimate": {
        "dev_weeks": "integer (development effort)",
        "qa_weeks": "integer (testing effort)",
        "deployment_weeks": "integer (cutover effort)",
        "total_weeks": "integer"
      },
      
      "cost_estimate": {
        "development_cost": "string (e.g., '$80K (8 weeks × $10K/week)')",
        "licensing_annual": "string or null (e.g., '$5K for Zapier')",
        "infrastructure": "string or null (e.g., '$2K AWS annual')",
        "total_year_1": "string (e.g., '$87K')",
        "total_3_year": "string (e.g., '$97K (incl. maintenance)')"
      },
      
      "pros": [
        "string (e.g., 'Full control over functionality')",
        "string (e.g., 'Can optimize for our specific workflow')"
      ],
      
      "cons": [
        "string (e.g., 'Longer time-to-market (12 weeks vs 2)')",
        "string (e.g., 'Ongoing maintenance burden')"
      ],
      
      "risk_profile": {
        "technical_risk": "enum (High | Medium | Low)",
        "schedule_risk": "enum (High | Medium | Low)",
        "vendor_risk": "string or null (if BUY; e.g., 'Zapier API deprecation risk')",
        "operational_risk": "string or null (e.g., 'Internal team must maintain code')"
      },
      
      "timeline": "string (e.g., 'Dev: 8 weeks, QA: 2 weeks, Cutover: 1 week. Total: 12 weeks. Go-live: Q3 2026')",
      
      "phase_1_constraint_alignment": {
        "budget_constraint": "string (e.g., '$500K max. This option: $87K. ✓ PASS')",
        "timeline_constraint": "string (e.g., 'Q3 2026. This option: 12 weeks from now. ✓ PASS')",
        "compliance_constraint": "string (e.g., 'GDPR compliance. This option: Uses certified vendor. ✓ PASS')"
      }
    }
  ],
  
  "recommendation": {
    "recommended_option": "integer (which option ID is best?)",
    "recommended_option_name": "string",
    "rationale": "string (Why is this option best given constraints?)",
    "key_decision_factors": [
      "string (e.g., 'Timeline: Build takes 12 weeks but we need Q3, so Buy is better')",
      "string (e.g., 'Cost: All options under $500K budget')",
      "string (e.g., 'Risk: Buy option has lower technical risk, acceptable vendor lock-in')"
    ]
  },
  
  "next_phase_input": {
    "selected_option": "integer",
    "selected_components": ["array (what gets built/bought)"],
    "effort_and_cost_baseline": "object (for Phase 3 Step 9 risk analysis)"
  }
}
```

## Quality Gate
Solution options are COMPLETE when:
- ✓ 2-3 distinct options presented (Build, Buy, Hybrid)
- ✓ Each option aligns with Phase 1 constraints
- ✓ Effort and cost estimated
- ✓ Risks identified
- ✓ Recommendation justified
