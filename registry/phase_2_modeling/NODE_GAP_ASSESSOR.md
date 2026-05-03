---
node_id: NODE_GAP_ASSESSOR
phase: phase_2_modeling
step: 4
babok_kas: ["4"]
babok_tasks: ["4.4 Define Change Strategy"]
babok_techniques: ["10.6 Business Capability Analysis", "10.41 Scope Modelling"]
---

# Node: Gap Assessor (As-Is → To-Be Delta Analysis)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_4` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_AS_IS_MAPPER.json`
- `workspace/context_memory/NODE_TO_BE_DESIGNER.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_GAP_ASSESSOR.json` (validated against `schema/node_contracts.json → NODE_GAP_ASSESSOR`).

**On gate failure:** log to `workspace/feedback_loop/NODE_GAP_ASSESSOR__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Quantifies the gap between As-Is and To-Be. Identifies what capabilities, systems, process changes, and skills are needed to move from current to desired state.

## BABOK Technique
Gap Analysis = Systematic comparison of As-Is and To-Be across multiple dimensions (Process, Technology, Skills, Organization, Data).

## Input Contract
```json
{
  "as_is_analysis": "object (from NODE_AS_IS_MAPPER)",
  "to_be_analysis": "object (from NODE_TO_BE_DESIGNER)",
  "confirmed_requirements": "array (from Phase 1 MOM; validation against gaps)"
}
```

## Processing Rules

1. **Map Gaps Across 5 Dimensions:**

   **Process Gap:**
   - Steps eliminated, added, or resequenced
   - For each process change: Who does it? When? With what tools?
   - Example: As-Is = "Order Specialist manually enters orders" → To-Be = "System auto-imports from Shopify, Specialist reviews exceptions"
   - Gap = "Need exception-handling workflow in the system"

   **Technology Gap:**
   - Systems that need to be added, replaced, or integrated
   - APIs, databases, reporting tools
   - Example: As-Is = "No API integration" → To-Be = "Real-time Shopify API import"
   - Gap = "Need to build/configure Shopify API integration"

   **Skills/Capability Gap:**
   - New skills staff need to learn
   - Training requirements
   - Example: As-Is = "Manual data entry skills" → To-Be = "Troubleshoot automated imports"
   - Gap = "Need training on API integration, error handling"

   **Organizational Gap:**
   - Changes to roles, reporting structure, handoffs
   - Example: As-Is = "Order Specialist does order entry + inventory" → To-Be = "System does both; Specialist reviews exceptions"
   - Gap = "Order Specialist role changes; may need headcount reduction or redeployment"

   **Data Gap:**
   - Data quality improvements needed
   - Data consolidation, cleansing
   - Example: As-Is = "Customer data spread across 3 systems" → To-Be = "Single master customer record"
   - Gap = "Need data migration and master data management"

2. **Quantify Each Gap:**
   - Effort (rough estimate: days/weeks of work)
   - Cost (if applicable: software licenses, hardware)
   - Risk (High/Medium/Low likelihood of problems during implementation)
   - Dependency (what must be done first?)

3. **Validate Against Phase 1 Requirements:**
   - Each gap should directly address a confirmed requirement from MOM
   - If gap exists but not required by MOM, flag as scope creep

## Output Format (JSON)

```json
{
  "gap_analysis": {
    "overall_gap_summary": "string (1-2 sentences: scope of transformation required)",
    
    "process_gap": {
      "changes_required": [
        {
          "change": "string (e.g., 'Eliminate manual order entry')",
          "as_is_step": "string (describe current)",
          "to_be_step": "string (describe future)",
          "impact_on_role": "string (which role(s) affected?)",
          "new_responsibilities": ["array (if role evolves)"],
          "effort_estimate": "string (e.g., '2 weeks process redesign + training')",
          "requires_requirement": "string (reference to Phase 1 MOM requirement)"
        }
      ],
      "process_risk": "enum (High | Medium | Low)",
      "process_risk_mitigation": "string (e.g., 'Pilot with one region first')"
    },
    
    "technology_gap": {
      "technology_needs": [
        {
          "capability": "string (e.g., 'Real-time order import from Shopify')",
          "as_is": "string (current state, e.g., 'Manual export/import')",
          "to_be": "string (desired state, e.g., 'API integration')",
          "solution_options": [
            "string (e.g., 'Build custom middleware')",
            "string (e.g., 'Use iPaaS platform (Zapier, Mulesoft)')"
          ],
          "rough_effort": "string (e.g., '6-8 weeks development')",
          "rough_cost_range": "string or null (e.g., '$50K-100K' or 'to be determined in Phase 3')",
          "risk": "enum (High | Medium | Low)",
          "requires_requirement": "string (reference to Phase 1 MOM)"
        }
      ],
      "systems_to_upgrade_replace_add": [
        "string (e.g., 'Add: Workflow engine for exception handling')",
        "string (e.g., 'Upgrade: ERP to latest version for API support')"
      ],
      "technology_risk": "enum (High | Medium | Low)",
      "technology_risk_factors": ["array (e.g., 'Vendor lock-in', 'Legacy system integration complexity')"]
    },
    
    "skills_capability_gap": {
      "skill_changes": [
        {
          "role": "string (e.g., 'Order Specialist')",
          "as_is_skills": ["array (e.g., 'Manual data entry', 'Customer service')"],
          "to_be_skills": ["array (e.g., 'Troubleshoot import errors', 'Use workflow management tool')"],
          "new_skills_required": ["array (diff between to_be and as_is)"],
          "training_plan": "string (e.g., '2-day workshop on API troubleshooting')",
          "effort_estimate": "string (e.g., '40 hours training + 2 weeks ramp-up')"
        }
      ],
      "training_timeline": "string (e.g., '1 month before go-live')",
      "training_cost_estimate": "string or null"
    },
    
    "organizational_gap": {
      "role_changes": [
        {
          "role": "string (e.g., 'Order Specialist')",
          "change": "string (e.g., 'Shift from data entry to exception handling')",
          "headcount_impact": "string (e.g., 'Reduce by 30% OR redeploy to customer service')",
          "change_management_risk": "enum (High | Medium | Low)"
        }
      ],
      "new_roles_needed": ["array (e.g., 'API Integration Support Engineer')"],
      "change_management_approach": "string (e.g., 'Engage resistors early; showcase benefits; offer retraining')"
    },
    
    "data_gap": {
      "data_migration_needs": [
        {
          "data_element": "string (e.g., 'Order history')",
          "as_is": "string (e.g., 'Scattered across 3 systems')",
          "to_be": "string (e.g., 'Consolidated in single ERP')",
          "effort": "string (e.g., '3 weeks')",
          "data_quality_risk": "enum (High | Medium | Low)"
        }
      ],
      "data_quality_improvements": ["array (e.g., 'Validation rules for phone numbers')"],
      "data_cleanup_effort": "string (e.g., '2 weeks')"
    },
    
    "consolidated_gap_summary": {
      "total_effort_estimate": "string (e.g., '20-25 weeks across all dimensions')",
      "total_cost_estimate": "string (e.g., '$150K-250K')",
      "critical_path_gap": "string (e.g., 'Technology integration is longest pole; must start immediately')",
      "overall_risk": "enum (High | Medium | Low)",
      "dependencies": [
        "string (e.g., 'Shopify API availability')",
        "string (e.g., 'Executive sponsor approval of organizational changes')"
      ]
    },
    
    "validation": {
      "gaps_map_to_phase_1_requirements": "boolean",
      "unplanned_gaps": ["array of gaps not covered by Phase 1 MOM; flag as scope creep"],
      "scope_creep_recommendation": "string (if any gaps outside Phase 1 scope, recommend change control)"
    }
  }
}
```

## Quality Gate Criteria
Gap analysis is COMPLETE when:
- ✓ All 5 dimensions (Process, Tech, Skills, Org, Data) are analyzed
- ✓ Each gap is tied to a specific Phase 1 requirement
- ✓ Effort, cost, and risk estimates are realistic
- ✓ Critical path identified (what must happen first)
- ✓ No "hidden" gaps—if gaps exist outside Phase 1 scope, escalate for change control
- ✓ Process owner + Tech lead have reviewed and agreed feasibility

If any ✗, refine gaps or escalate to sponsor if scope has expanded significantly.
