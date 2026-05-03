---
node_id: NODE_ELICITATION_PLANNER
phase: phase_1_initiation
step: 3
babok_kas: ["2"]
babok_tasks: ["2.1 Prepare for Elicitation"]
babok_techniques: ["10.5 Brainstorming", "10.10 Collaborative Games", "10.21 Focus Groups", "10.45 Survey or Questionnaire", "10.50 Workshops"]
---

# Node: Elicitation Planner (Method Selection)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_3` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_STAKEHOLDER_IDENTIFIER.json`
- `workspace/context_memory/NODE_RACI_POWER_GRID_MAPPER.json`
- `workspace/context_memory/NODE_ROOT_CAUSE_ANALYZER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_ELICITATION_PLANNER.json` (validated against `schema/node_contracts.json → NODE_ELICITATION_PLANNER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_ELICITATION_PLANNER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Selects optimal elicitation techniques for each stakeholder group based on their role, knowledge, and engagement level.

## BABOK Elicitation Techniques
- **Interview:** 1-on-1, structured (best for Sponsors, SMEs, Process Owners)
- **Workshop:** Group (best for consensus-building, cross-functional alignment)
- **Observation:** Shadowing, ethnography (best for validating process understanding)
- **Surveys/Questionnaires:** Scalable (best for large end-user populations)
- **Document Analysis:** Review current artifacts (best for understanding as-is)
- **Prototyping:** Interactive mockups (best for validating requirements clarity)
- **JAD (Joint Application Design):** Intensive, facilitated workshop (best for complex scope)

## Input Contract
```json
{
  "stakeholder_analysis": "object (from NODE_STAKEHOLDER_IDENTIFIER and RACI mapper)",
  "root_cause_analysis": "object (from NODE_ROOT_CAUSE_ANALYZER; informs technique depth)",
  "timeline_constraint": "string (e.g., '2 weeks', 'immediate')"
}
```

## Processing Rules

1. **Match Technique to Stakeholder Segment:**
   - **Sponsor:** Structured Interview (1 hour) + Executive Summary document review
   - **Process Owner:** Deep Interview (2 hours) + Workshop (half-day) + Observation (2-3 hours job shadowing)
   - **SME (Tech):** Interview (1-2 hours) + Document review + Proof-of-concept discussion
   - **SME (Domain):** Interview (1-2 hours) + Workshop participation
   - **End-User:** Workshop + Observation + Survey
   - **Influencer:** Interview (1-1.5 hours) + Group workshop participation
   - **Support (Finance, Legal):** Interview (1 hour) or Document review

2. **Sequence Elicitation:**
   - Week 1: All Sponsor + Process Owner interviews (build baseline understanding)
   - Week 2: Workshops with cross-functional group (surface contradictions, build consensus)
   - Week 2-3: Observation + prototyping (validate understanding)
   - Week 3-4: Final validation with key stakeholders

3. **Prepare Artifacts:**
   - Interview guides (different per stakeholder type)
   - Workshop agendas + pre-reads
   - Observation checklists
   - Survey templates

## Output Format (JSON)
```json
{
  "elicitation_plan": {
    "elicitation_schedule": [
      {
        "phase": "integer (1, 2, 3, or 4)",
        "phase_name": "string (e.g., 'Sponsor + Process Owner Interviews')",
        "timeline": "string (e.g., 'Week 1')",
        "techniques": ["array (Interview, Workshop, Observation, Survey)"],
        "stakeholders": ["array of roles"],
        "expected_outputs": ["array of artifact names"],
        "facilitator_notes": "string (tone, approach, time management)"
      }
    ],
    
    "per_stakeholder_approach": [
      {
        "stakeholder_role": "string (e.g., 'VP of Operations')",
        "technique": "string (Interview | Workshop | Observation | Survey | Document Analysis)",
        "duration": "string (e.g., '1 hour')",
        "key_questions": [
          "string (open-ended questions tailored to their expertise)"
        ],
        "success_criteria": [
          "string (What do we need to learn from this stakeholder?)"
        ]
      }
    ],
    
    "artifact_preparation": {
      "interview_guides": ["array of guide names + brief description"],
      "workshop_agendas": ["array of workshop names + expected outputs"],
      "observation_checklists": ["array of process/system observation checklists"],
      "survey_templates": ["array if applicable"]
    },
    
    "risk_mitigation": {
      "high_resistance_stakeholders": ["array (from Step 2 analysis)"],
      "mitigation_strategy": "string (e.g., 'Early one-on-one with resistor to understand concerns; pilot with champions first')",
      "escalation_triggers": [
        "string (e.g., 'If stakeholder refuses interview', 'If workshop reveals scope contradiction')"
      ]
    }
  },
  
  "next_action": "EXECUTE_ELICITATION_INTERVIEWS | REFINE_PLAN",
  "estimated_total_effort": "string (e.g., '40 BA hours over 3 weeks')"
}
```

## Collaboration Note
This plan drives the execution order and structure for NODE_ACTIVE_LISTENER. The active_listener will follow this plan and produce session notes.
