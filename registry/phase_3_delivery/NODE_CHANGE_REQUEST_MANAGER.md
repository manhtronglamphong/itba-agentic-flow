---
node_id: NODE_CHANGE_REQUEST_MANAGER
phase: phase_3_delivery
step: 9
babok_kas: ["3"]
babok_tasks: ["3.4 Assess Requirements Changes"]
babok_techniques: ["10.26 Item Tracking"]
---

# Node: Change Request Manager (Scope Change Control)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_9` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/../pending_change_request.json`
- `workspace/context_memory/../../workspace/state.json`

**MUST WRITE** output to `workspace/context_memory/NODE_CHANGE_REQUEST_MANAGER.json` (validated against `schema/node_contracts.json → NODE_CHANGE_REQUEST_MANAGER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_CHANGE_REQUEST_MANAGER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
During development, evaluates change requests (CRs) via Impact Analysis. Protects against scope creep while enabling legitimate scope adjustments.

## Trigger
A Change Request arrives during development (e.g., "Can we also integrate with Amazon seller central?")

## Input Contract
```json
{
  "change_request": {
    "cr_id": "string (e.g., 'CR-001')",
    "requested_by": "string (stakeholder name)",
    "description": "string (what change is being requested?)",
    "justification": "string (why is this change needed now?)",
    "proposed_implementation": "string or null (how to do it?)",
    "urgency": "enum (Critical | High | Medium | Low)"
  },
  
  "phase_1_baseline": "object (immutable MOM; CR must be validated against this)",
  "current_project_state": "object (schedule, budget, risks as of CR submission date)"
}
```

## Processing Rules

**CR Impact Analysis Framework:**

1. **Scope Classification:**
   - Is this change within Phase 1 confirmed scope? YES → Possible
   - Is this a bug fix (requirement not implemented correctly)? YES → Must be done
   - Is this a new requirement outside Phase 1 scope? YES → Scope expansion; requires approval

2. **Impact Assessment (if scope expansion):**
   - Effort: How many weeks of dev?
   - Cost: Budget impact?
   - Timeline: Delay to go-live?
   - Risk: What breaks if we add this?

3. **Decision Tree:**
   ```
   Is CR within Phase 1 scope?
     YES → Can we do it without delaying go-live?
       YES → APPROVE (low risk)
       NO → Offer decision: Delay go-live OR remove lower-priority feature
     NO → Is CR essential to business value?
       YES → CONDITIONAL APPROVAL (requires sponsor decision + timeline extension)
       NO → DEFER to Phase 2 / future release
   ```

## Output Format (JSON)

```json
{
  "change_request_analysis": {
    "cr_id": "string",
    "submitted_date": "ISO 8601",
    "analysis_date": "ISO 8601",
    
    "scope_assessment": {
      "in_phase_1_scope": "boolean",
      "type_of_change": "enum (Bug_Fix | Scope_Expansion | Optimization | Clarification)",
      "reasoning": "string"
    },
    
    "if_scope_expansion": {
      "impact_on_effort": "string (e.g., '+3 weeks dev')",
      "impact_on_cost": "string (e.g., '+$30K')",
      "impact_on_schedule": "string (e.g., 'Delays go-live from July 1 to July 22')",
      "impact_on_quality": "string (e.g., 'No impact if we reduce testing from 2 weeks to 1 week')",
      
      "trade_offs": [
        {
          "option": "string (e.g., 'Option 1: Approve CR + extend timeline')",
          "pros": ["array"],
          "cons": ["array"]
        }
      ]
    },
    
    "business_case": {
      "requested_by_role": "string (e.g., 'CEO')",
      "urgency_justification": "string (Is this critical or nice-to-have?)",
      "estimated_business_value": "string or null (e.g., '+$50K revenue/year')"
    },
    
    "decision": {
      "recommendation": "enum (APPROVE | CONDITIONAL_APPROVE | DEFER | REJECT)",
      
      "if_conditional": {
        "conditions": ["array (e.g., 'Sponsor approves 3-week schedule delay')"],
        "required_approvals": ["array (Sponsor, Tech Lead, etc.)"
        ]
      },
      
      "if_defer": {
        "reason": "string (Why not now?)",
        "target_release": "string (e.g., 'Phase 2, Q4 2026')"
      }
    },
    
    "audit_trail": {
      "changed_by": "string (BA name)",
      "approved_by": "string or null (sponsor name if approved)",
      "approval_date": "ISO 8601 or null",
      "documented_in": "string (e.g., 'Change Control Log, entry #47')"
    }
  }
}
```

## Change Control Governance
- **Minor CRs** (fits in sprint, no schedule impact): BA approves
- **Medium CRs** (delays sprint, minor schedule impact): Tech Lead + Sponsor approve
- **Major CRs** (extends go-live date, significant cost): Steering Committee approves

## Quality Gate
Change Control is effective when:
- ✓ Every CR is evaluated against Phase 1 baseline
- ✓ No unapproved scope creep (all changes logged and approved)
- ✓ Sponsor is decision-maker for scope expansion
- ✓ Trade-offs are transparent (delay vs cost vs quality)
