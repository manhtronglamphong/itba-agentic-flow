---
node_id: NODE_IMPACT_RISK_ANALYZER
phase: phase_3_delivery
step: 8
babok_kas: ["4"]
babok_tasks: ["4.3 Assess Risks"]
babok_techniques: ["10.38 Risk Analysis and Management", "10.19 Estimation"]
---

# Node: Impact & Risk Analyzer (Detailed Risk Assessment)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_8` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_SOLUTION_PROPOSER.json`
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_IMPACT_RISK_ANALYZER.json` (validated against `schema/node_contracts.json → NODE_IMPACT_RISK_ANALYZER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_IMPACT_RISK_ANALYZER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Deep dives into risks and impacts: What can go wrong? What's the blast radius? Mitigation strategies.

## Input Contract
```json
{
  "solution_options": "array (from NODE_SOLUTION_PROPOSER)",
  "gap_analysis": "object (technical dependencies, org changes)",
  "phase_1_mom": "object (stakeholders, risks identified)"
}
```

## Output Format (JSON)

```json
{
  "impact_and_risk_analysis": {
    "selected_solution": "string (from Solution Proposer recommendation)",
    
    "risks": [
      {
        "risk_id": "string (e.g., 'RISK-001')",
        "risk_statement": "string (e.g., 'Shopify API deprecates OAuth endpoints')",
        "probability": "enum (High | Medium | Low)",
        "impact_if_occurs": "enum (Critical | High | Medium | Low)",
        "risk_score": "integer (Probability × Impact; 1-25)",
        "affected_stakeholders": ["array (Sponsor, Dev team, Ops)"],
        
        "mitigation_strategy": "string (How to prevent or reduce?)",
        "contingency_plan": "string (If it happens anyway, what's Plan B?)",
        
        "monitoring": "string (How will we detect this risk early?)",
        "owner": "string (Who owns mitigation? e.g., 'Tech Lead')",
        "review_date": "string (When to reassess? e.g., 'Monthly')"
      }
    ],
    
    "high_priority_risks": [
      "string (filtered list of risk_score ≥ 15)"
    ],
    
    "impacts": {
      "organizational_impact": {
        "roles_affected": ["array (e.g., 'Order Specialist: shift from data entry to exception handling')"],
        "staffing_changes": "string or null (headcount reduction/growth?)",
        "training_required": "string (e.g., '40 hours training per Order Specialist')",
        "change_management_approach": "string"
      },
      
      "operational_impact": {
        "process_downtime": "string (How long is system down during cutover?)",
        "data_migration_impact": "string (Any data loss risk? Validation required?)",
        "customer_impact": "string (Will customers notice? Any disruption?)",
        "fallback_plan": "string (If cutover fails, how do we rollback?)"
      },
      
      "financial_impact": {
        "direct_costs": "string (Dev, infrastructure, licenses)",
        "indirect_costs": "string (Training, change mgmt, contingency)",
        "expected_benefits": "string (ROI from Phase 1 BRD)",
        "payback_period": "string (Months to break-even)"
      },
      
      "technical_debt": "string or null (Will this solution create new technical debt?)"
    },
    
    "dependencies": [
      {
        "dependency": "string (e.g., 'Shopify API integration')",
        "criticality": "enum (Critical | High | Medium | Low)",
        "owner": "string (Who controls this?)",
        "go_live_readiness": "string (Is it ready? Any delays expected?)",
        "fallback": "string or null (e.g., 'If Shopify API not ready, use manual import')"
      }
    ],
    
    "decision_gates": {
      "gate_1_sponsor_approval": {
        "gate_name": "Sponsor approves solution and risk profile",
        "go_live_decision": "Sponsor confirms: 'Yes, proceed with recommended option'",
        "required_by": "string (e.g., 'Friday, April 25, 2026')"
      },
      
      "gate_2_technical_feasibility": {
        "gate_name": "Tech lead confirms solution is implementable",
        "go_live_decision": "Tech lead: 'Development team can deliver this in 12 weeks'",
        "required_by": "string (e.g., 'Friday, April 25, 2026')"
      },
      
      "gate_3_change_readiness": {
        "gate_name": "Change management confirms organizational readiness",
        "go_live_decision": "Change lead: 'Stakeholders are engaged; training plan is solid'",
        "required_by": "string (e.g., 'Friday, April 25, 2026')"
      }
    }
  }
}
```

## Quality Gate
Risk analysis is COMPLETE when:
- ✓ All high-probability risks identified (Probability ≥ Medium)
- ✓ Each risk has mitigation + contingency
- ✓ High-priority risks (score ≥15) have owner assigned
- ✓ Decision gates are explicit
- ✓ Sponsor and Tech lead can review and approve risk profile
