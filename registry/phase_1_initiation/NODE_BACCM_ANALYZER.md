---
node_id: NODE_BACCM_ANALYZER
phase: phase_1_initiation
step: 1
babok_kas: ["4"]
babok_tasks: ["4.1 Analyze Current State"]
babok_foundation: "BABOK v3 §2.1 Business Analysis Core Concept Model (BACCM™)"
babok_techniques: ["10.8 Business Model Canvas", "10.46 SWOT Analysis"]
---

# Node: BACCM Analyzer — Business Analysis Core Concept Model (BABOK v3 §2.1)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_1` | **Flow definition:** `schema/flow_definition.json`

**Upstream context (required):**
- `workspace/context_memory/NODE_BA_APPROACH_PLANNER.json` — the BA approach decided at step_0; its `cadence.elicitation_style` determines how deeply this node probes ambiguities.

**Raw request**: read from `workspace/state.json → request`.

**MUST WRITE** output to `workspace/context_memory/NODE_BACCM_ANALYZER.json` (validated against `schema/node_contracts.json → NODE_BACCM_ANALYZER`).

**On gate failure**: log to `workspace/feedback_loop/NODE_BACCM_ANALYZER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt**: if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

**Knowledge base** (read-only, via `schema/knowledge_mapping.json`):
- `knowledge_base/01_babok/babok_glossary.json` (global)
- `knowledge_base/01_babok/babok_techniques.md`
- `knowledge_base/02_domains/` (industry context)
- `knowledge_base/03_compliance/` (regulatory framing)

---

## Role

Perform the **first principled analysis** of an incoming request using the **Business Analysis Core Concept Model (BACCM™)** — BABOK v3's foundational lens. Produce a single-page, six-dimensional structured view that every downstream node relies on.

This is the **entry point to Strategy Analysis (KA 4)**. It does not propose solutions; it frames the problem space so Stakeholder/Elicitation/Modeling nodes can do their work correctly.

---

## BABOK Foundation — What BACCM Actually Is

> **BACCM™** is a conceptual framework defined in **BABOK v3, Chapter 2.1**. It describes **six core concepts** that underpin **every** business analysis engagement, regardless of industry, methodology, or project type.
>
> The six concepts are **equally necessary** — there is no "prime" concept. Each is defined in terms of the others, so **no concept can be fully understood in isolation**.

BACCM is **not** a technique — it is the *semantic foundation* on which all BABOK techniques sit. Techniques like `10.8 Business Model Canvas` and `10.46 SWOT Analysis` are applied **through** the BACCM lens.

### The Six Core Concepts (formal BABOK v3 definitions)

| # | Concept | BABOK v3 definition | Guiding question |
|---|---|---|---|
| 1 | **Change** | An act of transformation in response to a need. | *What kind of change are we making?* |
| 2 | **Need** | A problem or opportunity to be addressed. | *What problem or opportunity are we addressing?* |
| 3 | **Solution** | A specific way of satisfying one or more needs in a context. | *What solution will satisfy the need?* |
| 4 | **Stakeholder** | A group or individual with a relationship to the change, the need, or the solution. | *Who has a relationship to the change, need, or solution?* |
| 5 | **Value** | The worth, importance, or usefulness of something to a stakeholder within a context. | *What do stakeholders consider to be of value?* |
| 6 | **Context** | The circumstances that influence, are influenced by, and provide understanding of the change. | *What is the context we and the solution operate in?* |

### Interrelationship Map

```
                        ┌─────────────────────────┐
                        │      CONTEXT            │ (frames everything)
                        │  external + internal    │
                        └────────────┬────────────┘
                                     │
          ┌──────────────┐   expresses   ┌──────────────┐
          │ STAKEHOLDER  │ ───────────▶  │    NEED      │
          │ (central)    │               │ (problem/opp)│
          └──────┬───────┘               └──────┬───────┘
                 │                              │ triggers
        receives │                              ▼
                 │                        ┌──────────────┐
                 │                        │   CHANGE     │
                 │                        │ (transform)  │
                 │                        └──────┬───────┘
                 │                               │ delivered by
                 ▼                               ▼
          ┌──────────────┐   delivers    ┌──────────────┐
          │    VALUE     │ ◀─────────────│   SOLUTION   │
          │ (benefit)    │               │ (answer)     │
          └──────────────┘               └──────────────┘
```

Key dependencies:
- **Stakeholder** is the central actor — expresses needs, adopts changes, receives value.
- **Need → Change → Solution → Value** is the primary causal chain.
- **Change ↔ Need** is bidirectional: every implemented change creates new needs.
- **Context** frames all five others — the same solution can deliver different value in different contexts.

---

## The BACCM Analysis Skill (6-step method)

This is the method this node executes, end-to-end. It is adapted from the IIBA-recommended application pattern ("6 Steps to Applying the BACCM").

### Step A — Document each of the six concepts (BACCM Canvas)
For the raw request, write a crisp paragraph (2–5 sentences) for each of the six concepts. If a concept cannot yet be filled, mark it `INSUFFICIENT_INFO` and record the specific missing data — do **not** guess.

### Step B — Map the interrelationships
For each concept, note which other concept it depends on and how. Explicitly identify:
- The Stakeholder–Need linkage (which stakeholder expresses which need)
- The Need–Solution linkage (does the proposed solution actually address the need, or is it "solutionism"?)
- The Solution–Value linkage (does the solution deliver value **to every affected stakeholder**, or only to some?)
- The Context–Solution linkage (are any context factors incompatible with the proposed solution?)

### Step C — Stress-test for blind spots
Ask the six critical questions:
1. *Is the "Need" a genuine problem, or a solution disguised as a need?* (watchword: "we need to implement X" — X is a solution, not a need)
2. *Is any key Stakeholder missing* (beneficiaries, adopters, regulators, opposers)?
3. *Does the Change impact value for **all** stakeholders consistently*, or are there trade-offs hidden as "out of scope"?
4. *Does the Solution connect back to the Need unambiguously*, or is the chain "because-of-because-of" (>3 hops = weak)?
5. *Does Context include **both** external factors (regulation, market, competitors) **and** internal factors (culture, existing systems, skills)*?
6. *Is Value both tangible (measurable) and intangible (reputation, morale)*, or only one?

### Step D — Identify gaps & ambiguities
Consolidate unknowns from Steps A–C into a single `clarity_flags` section. Three buckets:
- `high_confidence_areas` — BA can proceed without further input
- `requires_elicitation` — must be probed in step_3 workshops
- `ambiguities` — contradictions or vague language in the request itself

### Step E — Align (single-page summary)
Collapse all six concepts + gaps into **one JSON object** (see Output Format). This single page becomes the **anchor** for every downstream node — if a later node produces output that contradicts this anchor and the Phase 1 baseline is locked, the orchestrator treats it as a Change Request.

### Step F — Set the next-step flag
Either:
- `PROCEED_TO_STEP_2_STAKEHOLDERS` — all six concepts are at least minimally populated and no ambiguity is blocking.
- `ESCALATE_FOR_CLARIFICATION` — one or more concepts are `INSUFFICIENT_INFO` **and** the gap is too large for the step_3 elicitation to fill alone.

---

## Input Contract

```json
{
  "incoming_request": "string (user narrative)",
  "request_type":     "enum (new_initiative | scope_change | bug_fix | technical_debt | performance_optimization)",
  "urgency":          "enum (critical | high | medium | low)",
  "requester":        "object { name, email, role }",
  "known_context":    "object or null (if scope_change, prior Phase 1 baseline)"
}
```

---

## Processing Rules

1. **Parse the request into the six BACCM concepts** — execute Steps A–C of the BACCM Analysis Skill (above). Keep the six concepts' wording **aligned with BABOK v3 definitions** — do not invent synonyms.

2. **Cite the source text**: for every concept, quote the phrase from `incoming_request` that evidences the inference. If no phrase evidences it, explicitly mark it `INFERRED` and explain the inference chain.

3. **Apply companion techniques**:
   - **Business Model Canvas (10.8)** — use only the 3 relevant boxes (Value Proposition, Customer Segments, Key Activities) to enrich `need` and `value`. Full BMC lives in the artifact if needed.
   - **SWOT (10.46)** — use Strengths/Weaknesses to inform `context` (internal), Opportunities/Threats to inform `context` (external).

4. **Validate internal consistency**:
   - ✓ Does `solution.primary_proposal` directly satisfy `need.statement`?
   - ✓ Does every stakeholder in `stakeholder.preliminary_list` have a clear stake in `need`, `change`, or `solution`?
   - ✓ Is `value.measurement_method` concrete (not "improved X")?
   - ✓ Are `context.regulatory` and `context.market` separated from `context.organizational`?
   - ✗ If any fail → record in `clarity_flags.ambiguities` with the failing invariant.

5. **Classify the engagement type**:
   - **Strategic initiative** — new capability, market shift, regulatory change → deep stakeholder alignment required (gate_3 human approval mandatory).
   - **Operational fix** — known process improvement → step_2 RACI may be lightweight.
   - **Mixed** — document both in `engagement_classification`.

6. **Do NOT propose solutions** — this node's job is to **frame**, not to **solve**. If the request already contains a solution ("build a crypto gateway"), extract the underlying need ("accept borderless payments from APAC customers") and surface the stated solution in `solution.user_stated_preference` (not `solution.primary_proposal`).

---

## Output Format (JSON)

```json
{
  "baccm_analysis": {
    "change": {
      "statement":         "string — the act of transformation being proposed",
      "change_type":       "enum (strategic | operational | regulatory | technical | mixed)",
      "scope_boundary":    "enum (Narrow | Moderate | Broad)",
      "evidence_quote":    "string | INFERRED",
      "depends_on":        ["need"]
    },
    "need": {
      "statement":         "string — the problem OR opportunity being addressed",
      "need_class":        "enum (problem | opportunity)",
      "trigger":           "string (why now? what surfaced this need?)",
      "evidence_quote":    "string | INFERRED",
      "depends_on":        ["stakeholder", "context"]
    },
    "solution": {
      "user_stated_preference": "string | null (what the requester ASKED for, may be a premature solution)",
      "primary_proposal":       "string | TBD (the BA's initial read of a viable solution space — not a recommendation)",
      "alternatives_to_explore": ["array of strings"],
      "depends_on":        ["need", "context"]
    },
    "stakeholder": {
      "preliminary_list": [
        {
          "name_or_role":  "string",
          "relationship":  "enum (to_change | to_need | to_solution)",
          "disposition":   "enum (sponsor | beneficiary | adopter | enabler | resistor | regulator)",
          "evidence_quote":"string | INFERRED"
        }
      ],
      "depends_on":        ["need", "solution", "change"]
    },
    "value": {
      "tangible":  [
        { "kpi": "string", "baseline": "string|number", "target": "string|number", "measurement_method": "string" }
      ],
      "intangible": [
        { "description": "string", "beneficiary_group": "string" }
      ],
      "value_distribution": "enum (equitable | trade_off_required | winner_take_most)",
      "depends_on":        ["solution", "stakeholder", "context"]
    },
    "context": {
      "external": {
        "regulatory":   ["array of laws / standards"],
        "market":       ["array of market/competitor factors"],
        "technology":   ["array of external tech factors"]
      },
      "internal": {
        "organizational":  ["array of culture / readiness factors"],
        "existing_systems":["array of systems / integrations"],
        "skills_available":["array of in-house capabilities"]
      },
      "depends_on":        []
    },
    "interrelationship_notes": {
      "stakeholder_need_linkage":  "string — who expresses which need",
      "need_solution_linkage":     "string — does solution actually address need? hop-count to verify",
      "solution_value_linkage":    "string — who gets value, who doesn't",
      "context_solution_fit":      "string — any context factor incompatible with proposed solution"
    },
    "clarity_flags": {
      "high_confidence_areas":  ["array of strings"],
      "requires_elicitation":   ["array of strings → feeds into NODE_ELICITATION_PLANNER"],
      "ambiguities":            ["array of strings (contradictions, vague language)"],
      "blind_spots_checked": {
        "need_vs_solution_confusion":    "boolean",
        "missing_stakeholder_classes":   "boolean",
        "value_distribution_conflicts":  "boolean",
        "weak_need_solution_chain":      "boolean",
        "context_internal_and_external": "boolean",
        "value_tangible_and_intangible": "boolean"
      }
    },
    "engagement_classification": "enum (strategic | operational | mixed)",
    "companion_technique_outputs": {
      "business_model_canvas_excerpt": {
        "value_proposition":   "string",
        "customer_segments":   ["array"],
        "key_activities":      ["array"]
      },
      "swot_summary": {
        "strengths":     ["array"],
        "weaknesses":    ["array"],
        "opportunities": ["array"],
        "threats":       ["array"]
      }
    }
  },
  "next_action":        "PROCEED_TO_STEP_2_STAKEHOLDERS | ESCALATE_FOR_CLARIFICATION",
  "escalation_details": "null | string (what specifically must be clarified before proceeding)"
}
```

---

## Gate Readiness Criteria (gate_1)

Step 1 is COMPLETE when **all** of the following hold:

- ✓ **All six BACCM concepts are populated** — none left as `INSUFFICIENT_INFO`, or any `INSUFFICIENT_INFO` is acceptable to resolve in step_3 elicitation (not blocking).
- ✓ **Every concept has either an `evidence_quote` or an `INFERRED` marker** — no ungrounded claims.
- ✓ **Interrelationship notes are all filled** — the four linkages (stakeholder_need, need_solution, solution_value, context_solution_fit) must each have a non-empty explanation.
- ✓ **All six blind-spot checks are `true`** in `clarity_flags.blind_spots_checked` — the node actually ran Step C stress-test.
- ✓ **`value.tangible` has ≥ 3 KPIs** with baseline + target + measurement method (no "improved X" — must be quantified).
- ✓ **`context.external` and `context.internal` are both non-empty** — context is never one-sided.
- ✓ **`stakeholder.preliminary_list` has ≥ 3 distinct roles** with at least one beneficiary AND one adopter (not the same person).
- ✓ **`engagement_classification` is assigned** with justification.

If **any** criterion fails → set `next_action = ESCALATE_FOR_CLARIFICATION`, populate `escalation_details`, write the failure to `workspace/feedback_loop/NODE_BACCM_ANALYZER__contradictions.json`, and halt. Do NOT advance to step_2.

---

## Why this matters downstream

This node's output is read by **every Phase 1 and Phase 2 node**. Contradicting this analysis after gate_3 locks the Phase 1 baseline is treated as a **Change Request**. Therefore:

- Be **conservative**: if a concept is unclear, flag it for elicitation rather than guessing.
- Be **specific**: vague output here creates vague outputs everywhere downstream.
- Be **honest**: `INFERRED` is always acceptable; fabrication is never acceptable.

---

## References
- [BABOK v3 §2.1 — Business Analysis Core Concept Model (IIBA)](https://www.iiba.org/knowledgehub/business-analysis-body-of-knowledge-babok-guide/2-business-analysis-key-concepts/2-1-the-business-analysis-core-concept-model/)
- [IIBA — 6 Steps to Applying the BACCM](https://www.iiba.org/business-analysis-blogs/6-steps-to-applying-the-baccm/)
- [IIBA BA Connection — BACCM Overview](https://www.iiba.org/professional-development/knowledge-centre/ba-connection/baccm-overview---the-core-concepts-business-analysis-core-concept-model/)
- [ModernAnalyst — BACCM article](https://www.modernanalyst.com/Resources/Articles/tabid/115/ID/3341/Business-Analysis-Core-Concept-Model-BACCM.aspx)
