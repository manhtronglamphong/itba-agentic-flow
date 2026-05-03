---
node_id: NODE_INVEST_VERIFIER
phase: phase_2_modeling
step: 7
babok_kas: ["3", "5"]
babok_tasks: ["3.3 Prioritize Requirements", "5.2 Verify Requirements"]
babok_techniques: ["10.33 Prioritization", "10.48 User Stories"]
---

# Node: INVEST Verifier (User Story Quality Check)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_7` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_SRS_BUILDER.json`
- `workspace/context_memory/NODE_BDD_ACCEPTANCE_CRITERIA.json`
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`

**MUST WRITE** output to `workspace/context_memory/NODE_INVEST_VERIFIER.json` (validated against `schema/node_contracts.json → NODE_INVEST_VERIFIER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_INVEST_VERIFIER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Validates that all requirements pass INVEST criteria (Independent, Negotiable, Valuable, Estimable, Small, Testable). Ensures dev team can implement them as user stories.

## INVEST Criteria
- **I**ndependent: Can be developed without dependency on other stories?
- **N**egotiable: Scope is flexible; can be refined with dev team?
- **V**aluable: Delivers clear business value?
- **E**stimable: Dev can estimate effort (in story points)?
- **S**mall: Can be completed in 1-2 sprints?
- **T**estable: Can verify it works (acceptance criteria clear)?

## Input Contract
```json
{
  "srs_requirements": "array (from NODE_SRS_BUILDER)",
  "bdd_acceptance_criteria": "object (from NODE_BDD_ACCEPTANCE_CRITERIA)",
  "gap_analysis": "object (effort estimates available)"
}
```

## Processing Rules

For each requirement, apply INVEST checklist:

**❌ FAIL if:**
- **Not Independent:** "Requires ORDER-001 completed first" → Break into separate story
- **Not Estimable:** Vague scope ("Make order processing faster") → Refine acceptance criteria
- **Too Large:** Effort >13 story points → Split into multiple stories
- **Not Testable:** "System should be reliable" → Add measurable acceptance criteria
- **Not Valuable:** "Technical refactoring of payment module" → Connect to business value or defer

**✅ PASS if:**
- Can dev team implement independently?
- Can dev team estimate effort?
- Can QA write automated tests?
- Will complete in <2 sprints?
- Delivers business value?

## Output Format (JSON)

```json
{
  "invest_verification": {
    "total_requirements_reviewed": "integer",
    "passed_invest_criteria": "integer",
    "failed_invest_criteria": "integer",
    
    "detailed_review": [
      {
        "requirement_id": "string (e.g., 'REQ-F-001')",
        "requirement_text": "string",
        "invest_scores": {
          "independent": {
            "pass": "boolean",
            "issue": "string or null (if fail)",
            "remediation": "string or null (how to fix?)"
          },
          "negotiable": {
            "pass": "boolean",
            "issue": "string or null",
            "remediation": "string or null"
          },
          "valuable": {
            "pass": "boolean",
            "issue": "string or null",
            "remediation": "string or null"
          },
          "estimable": {
            "pass": "boolean",
            "issue": "string or null",
            "remediation": "string or null"
          },
          "small": {
            "pass": "boolean",
            "estimated_story_points": "integer (1-13)",
            "issue": "string or null (if >13)",
            "remediation": "string or null"
          },
          "testable": {
            "pass": "boolean",
            "acceptance_criteria_count": "integer",
            "issue": "string or null",
            "remediation": "string or null"
          }
        },
        "overall_invest_status": "enum (PASS | FAIL)",
        "recommended_action": "string (Accept as-is | Refine and retry | Split into multiple stories)"
      }
    ],
    
    "summary": {
      "pass_rate": "string (e.g., '85%')",
      "common_issues": [
        "string (e.g., 'Multiple requirements lack acceptance criteria')"
      ],
      "recommendations": [
        "string (e.g., 'Split REQ-F-002 into 2 smaller stories'; 'Add acceptance criteria to REQ-NF-001')"
      ]
    }
  }
}
```

## Quality Gate
Phase 2 verification is COMPLETE when:
- ✓ ≥90% of requirements pass INVEST criteria
- ✓ All FAILED requirements have remediation plan
- ✓ Dev team reviews and agrees stories are estimable
- ✓ No requirement is larger than 13 story points

If <90% pass, remediate and retry.
