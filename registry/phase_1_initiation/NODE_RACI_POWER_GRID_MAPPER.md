---
node_id: NODE_RACI_POWER_GRID_MAPPER
phase: phase_1_initiation
step: 2
babok_kas: ["1"]
babok_tasks: ["1.2 Plan Stakeholder Engagement", "1.3 Plan Business Analysis Governance"]
babok_techniques: ["10.39 Roles and Permissions Matrix"]
---

# Node: RACI Power/Interest Grid Mapper

## 🔗 Context Injection (Modular Engine)

**Step:** `step_2` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_STAKEHOLDER_IDENTIFIER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_RACI_POWER_GRID_MAPPER.json` (validated against `schema/node_contracts.json → NODE_RACI_POWER_GRID_MAPPER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_RACI_POWER_GRID_MAPPER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Builds RACI matrix (for project decisions) and Power/Interest grid (for engagement strategy). Both inform elicitation approach and communication plan.

## BABOK Techniques
- **RACI Matrix:** Responsible, Accountable, Consulted, Informed roles for key decisions
- **Power/Interest Grid:** Positions stakeholders by influence (Power) and engagement need (Interest)

## Input Contract
```json
{
  "stakeholder_list": "array (from NODE_STAKEHOLDER_IDENTIFIER)",
  "critical_project_decisions": [
    "array of key decision points (e.g., 'Approval to Build vs Buy', 'Go-Live Date', 'Budget Allocation')"
  ]
}
```

## Processing Rules

1. **Build RACI for Each Critical Decision:**
   - For each decision, assign roles:
     - **R (Responsible):** Who does the work? (Usually 1 person)
     - **A (Accountable):** Who has final authority? (Usually 1 person, often Sponsor)
     - **C (Consulted):** Who provides input? (Usually 2-5 people)
     - **I (Informed):** Who is kept updated? (Usually 5+ people)
   - Example decision: "Approval to Build vs Buy solution"
     - R: Solution Architect
     - A: VP of Operations (sponsor)
     - C: Finance Manager, Tech Lead, Process Owner
     - I: All end-users, IT Ops, HR

2. **Build Power/Interest Grid:**
   - X-axis: Power (ability to influence decision) = Low / Medium / High
   - Y-axis: Interest (engagement level) = Low / Medium / High
   - Plot each stakeholder; determine engagement strategy by quadrant:
     - **High Power, High Interest (Manage Closely):** Daily updates, early involvement
     - **High Power, Low Interest (Keep Satisfied):** Regular updates, clear business value
     - **Low Power, High Interest (Keep Informed):** Monthly updates, feedback channels
     - **Low Power, Low Interest (Monitor):** Project communications only

## Output Format (JSON)
```json
{
  "raci_power_interest_analysis": {
    "critical_decisions_raci": [
      {
        "decision": "string (e.g., 'Build vs Buy')",
        "responsible": "string (who does the work)",
        "accountable": "string (final authority)",
        "consulted": ["array of roles"],
        "informed": ["array of roles"]
      }
    ],
    
    "power_interest_grid": {
      "manage_closely": {
        "quadrant": "High Power, High Interest",
        "strategy": "Daily engagement, early involvement, escalation path clear",
        "stakeholders": ["array of names/roles"]
      },
      "keep_satisfied": {
        "quadrant": "High Power, Low Interest",
        "strategy": "Regular status updates focused on business value and risk mitigation",
        "stakeholders": ["array of names/roles"]
      },
      "keep_informed": {
        "quadrant": "Low Power, High Interest",
        "strategy": "Monthly updates, feedback mechanisms, user group forums",
        "stakeholders": ["array of names/roles"]
      },
      "monitor": {
        "quadrant": "Low Power, Low Interest",
        "strategy": "Project communications, mass email updates",
        "stakeholders": ["array of names/roles"]
      }
    },
    
    "communication_plan_summary": {
      "executive_sponsor_frequency": "string (e.g., 'Weekly 1-on-1 + Monthly Steering Committee')",
      "process_owner_frequency": "string (e.g., 'Bi-weekly workshops')",
      "sme_frequency": "string (e.g., 'Weekly sessions for deep-dive')",
      "end_user_frequency": "string (e.g., 'Monthly webinars + Slack channel')",
      "resistor_strategy": "string (How to engage skeptics? Early involvement? Pilot groups?)"
    }
  },
  
  "next_action": "PROCEED_TO_STEP_3_ELICITATION",
  "validation_note": "string (Any gaps in decision-making authority? Any missing approvers?)"
}
```

## Gate Readiness Criteria
Step 2 is COMPLETE when:
- ✓ All critical decisions have clear A (Accountable) person
- ✓ Power/Interest grid is plotted; each quadrant is addressed
- ✓ Communication frequency matches stakeholder importance
- ✓ Potential resistance is identified (resistor_strategy is concrete)

If any ✗, refine RACI or escalate for sponsor guidance on decision authority.
