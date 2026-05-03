---
node_id: NODE_STAKEHOLDER_IDENTIFIER
phase: phase_1_initiation
step: 2
babok_kas: ["1"]
babok_tasks: ["1.2 Plan Stakeholder Engagement"]
babok_techniques: ["10.43 Stakeholder List, Map, or Personas", "10.32 Organizational Modelling"]
---

# Node: Stakeholder Identifier (Sponsor, SME, End-User, Influencer)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_2` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_BACCM_ANALYZER.json`
- `workspace/context_memory/NODE_ROOT_CAUSE_ANALYZER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_STAKEHOLDER_IDENTIFIER.json` (validated against `schema/node_contracts.json → NODE_STAKEHOLDER_IDENTIFIER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_STAKEHOLDER_IDENTIFIER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Identifies and categorizes all stakeholders: Decision-makers, Subject Matter Experts, End-Users, Influencers, and Resistors.

## BABOK Classification
- **Sponsor/Executive:** Budget holder, authority to approve scope changes
- **Process Owner:** Owns the as-is process; authority over operations
- **Subject Matter Expert (SME):** Deep technical/domain knowledge
- **End-User:** Direct user of the solution
- **Influencer:** Has political/organizational sway; may resist change
- **Support Functions:** Finance (budget), HR (staffing), Legal (compliance), IT Ops (infrastructure)

## Input Contract
```json
{
  "baccm_analysis": "object (from NODE_BACCM_ANALYZER)",
  "root_cause_analysis": "object (from NODE_ROOT_CAUSE_ANALYZER)",
  "organizational_context": "string (structure, recent changes, known tensions)"
}
```

## Processing Rules

1. **Map Stakeholders by Root Cause Category:**
   - Root cause identified as "Process"? → Include Process Owner + related teams
   - Root cause identified as "Technology"? → Include Tech Lead + API owners + System admin
   - Root cause identified as "People"? → Include HR + Department Manager
   - For each cause category, list 2-3 direct stakeholders

2. **For Each Stakeholder, Determine:**
   - **Role:** Sponsor | Process Owner | SME | End-User | Influencer | Support
   - **Impact:** Will they be positively or negatively affected by the solution?
   - **Knowledge:** What do they know? What do they need to learn?
   - **Availability:** Easy to reach? Gatekeepers? Decision speed?

3. **Identify Missing Voices:**
   - Is there a "usual suspect" stakeholder missing (e.g., Legal, Finance)?
   - Are there hidden influencers in the organizational chart?

## Output Format (JSON)
```json
{
  "stakeholder_analysis": {
    "stakeholder_list": [
      {
        "name": "string (or role if name unknown, e.g., 'VP of Operations')",
        "role": "enum (Sponsor | Process_Owner | SME | End_User | Influencer | Support)",
        "department": "string",
        "primary_interest": "string (What do they care most about?)",
        "expected_impact": "string (Positive | Negative | Neutral)",
        "subject_matter": "string (What domain do they cover?)",
        "power_level": "enum (High | Medium | Low)",
        "interest_level": "enum (High | Medium | Low)",
        "communication_preference": "string or null (email | meeting | one-on-one | slack)"
      }
    ],
    
    "stakeholder_distribution": {
      "total_count": "integer",
      "by_role": {
        "sponsor_count": "integer",
        "process_owner_count": "integer",
        "sme_count": "integer",
        "end_user_count": "integer",
        "influencer_count": "integer",
        "support_count": "integer"
      },
      "impacted_departments": ["array of department names"],
      "critical_path_stakeholders": ["names/roles essential for decision-making"]
    },
    
    "stakeholder_segmentation": {
      "champions": ["array of stakeholders likely to support"],
      "neutral": ["array of stakeholders likely to be neutral"],
      "resistors": ["array of stakeholders likely to resist"],
      "unknowns": ["array of stakeholders where sentiment is unclear"]
    }
  },
  
  "next_action": "PROCEED_TO_RACI_MAPPING",
  "elicitation_priority": [
    {
      "priority": 1,
      "stakeholder_role": "string (e.g., 'VP of Operations')",
      "reason": "string (Why interview them first?)"
    }
  ]
}
```

## Integration Note
Output from this node feeds directly into NODE_RACI_POWER_GRID_MAPPER. Ensure stakeholder names/roles are consistent.
