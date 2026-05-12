---
node_id: NODE_ROOT_CAUSE_ANALYZER
phase: phase_1_initiation
step: 1
babok_kas: ["4"]
babok_tasks: ["4.1 Analyze Current State"]
babok_techniques: ["10.40 Root Cause Analysis"]
runs_parallel_with: "NODE_BACCM_ANALYZER"
---

# Node: Root Cause Analyzer — BABOK v3 Technique 10.40

## 🔗 Context Injection (Modular Engine)

**Step:** `step_1` (companion to `NODE_BACCM_ANALYZER`) | **Flow definition:** `schema/flow_definition.json`

**Upstream context (required):**
- `workspace/context_memory/NODE_BACCM_ANALYZER.json` — MUST read before starting:
  - `baccm_analysis.need.statement` → the starting problem/opportunity to analyze
  - `baccm_analysis.need.need_class` → determines analysis mode (`problem` vs `opportunity`)
  - `baccm_analysis.change.statement` → the transformation being proposed
  - `baccm_analysis.context` → environmental backdrop for Fishbone categories
  - `baccm_analysis.clarity_flags.requires_elicitation` → scope what can be confirmed vs inferred

**MUST WRITE** output to `workspace/context_memory/NODE_ROOT_CAUSE_ANALYZER.json`
(validated against `schema/node_contracts.json → NODE_ROOT_CAUSE_ANALYZER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_ROOT_CAUSE_ANALYZER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, suspend and route to `NODE_CHANGE_REQUEST_MANAGER`.

**If BACCM returned `ESCALATE_FOR_CLARIFICATION`:** still run this node using what IS available — mark all causes derived from unclear BACCM areas as `INFERRED LOW`. Note which clarity_flags affect analysis depth in `analysis_constraints`.

**Knowledge base** (read-only, via `schema/knowledge_mapping.json`):
- `knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md` (global — mandatory)
- `knowledge_base/01_babok/babok_glossary.json` (global)
- `knowledge_base/01_babok/babok_techniques.md`

---

## Role

Drill beneath the surface symptom — the "stated problem" or "opportunity gap" from BACCM — to find the **genuine root cause(s)** driving the need. Without this, solutions address symptoms only and the need resurfaces after go-live.

This node does **not** propose solutions. It produces a structured causal diagnosis that every downstream node (especially `NODE_GAP_ASSESSOR`, `NODE_SOLUTION_PROPOSER`, `NODE_IMPACT_RISK_ANALYZER`) uses to ensure recommendations are causally grounded.

---

## BABOK Foundation — What Root Cause Analysis Is

> **Root Cause Analysis (BABOK v3 §10.40)** is a structured technique for identifying the most basic or underlying reason(s) why a problem or gap exists. Addressing symptoms without their root causes produces solutions that fail to prevent recurrence.

### Key BABOK Definitions

| Term | BABOK v3 Definition |
|---|---|
| **Symptom** | A visible sign of a problem — the thing stakeholders observe and complain about. Solving only the symptom does not fix the underlying issue. |
| **Contributing cause** | A factor that worsens or enables the symptom, but is itself caused by something deeper. |
| **Root cause** | The deepest actionable reason — the cause that, when corrected, prevents the symptom from recurring. A root cause is typically under the organization's control or influence. |

### When you have found a root cause (stopping criteria)

You have reached a root cause when:
- Further "Why?" questions lead to **external, uncontrollable factors** (regulatory laws, market forces) — these become **context constraints**, not solvable root causes
- The answer is **a policy, decision, or systemic gap** that the organization can actually change
- Asking one more "Why?" produces circular reasoning

### Three Techniques (all from BABOK v3 §10.40)

| Technique | Best For | How Used in This Node |
|---|---|---|
| **5 Whys** | Linear, single-cause chains | Primary technique for each identified cause thread |
| **Fishbone / Ishikawa Diagram** | Multi-cause problems across categories | Organizes all causes into 6 domains; surfaces hidden interactions |
| **Fault Tree Analysis (FTA)** | Complex, high-risk problems with multiple failure paths | Optional — use when BACCM engagement_classification = strategic AND context includes regulatory/safety risk |

### Analysis Mode — Determined by BACCM

| BACCM `need.need_class` | Analysis Mode | Primary Question |
|---|---|---|
| `problem` | **Root Cause Mode** — standard 5 Whys + Fishbone | "Why does this problem exist?" |
| `opportunity` | **Barrier Analysis Mode** — inverted Fishbone | "What conditions or barriers are preventing us from capturing this opportunity?" |

> **Important:** An `opportunity` need does NOT mean there is no problem. It means the *framing* is forward-looking. Run Barrier Analysis to find what must change to enable the opportunity.

---

## The RCA Skill (4-Step Method)

### Step 1 — Anchor to BACCM Need
Read `NODE_BACCM_ANALYZER → baccm_analysis.need.statement`.
- **Problem mode:** Use the need statement as the top-level symptom. Begin 5 Whys from here.
- **Opportunity mode:** Reframe as: *"What is currently preventing [need statement] from being realized?"* — this becomes the starting point for Barrier Analysis.

Cite the BACCM need statement as `T2` evidence (upstream node output).

### Step 2 — Execute 5 Whys Chain(s)
For each identified cause thread, drill down:
1. Start with the symptom or barrier from Step 1
2. Ask "Why does this exist?" — document the answer
3. Repeat until stopping criteria are met (see above) — typically 3–7 levels
4. Mark each answer with an evidence tier (T1/T2/T3)
5. If the chain forks (multiple causes at one level) → run a separate branch

> **Rule:** Never jump more than one causal hop per "Why" — each answer must be the **direct** cause of the level above it.

### Step 3 — Fishbone Categorization
Sort all identified causes (from all 5 Whys chains) into 6 categories. Use BACCM's `context` to populate the External category:

| # | Category | Covers | Maps to BACCM |
|---|---|---|---|
| 1 | **People & Organization** | Skills gaps, team structure, decision authority, culture | `stakeholder`, `context.internal.organizational` |
| 2 | **Process & Governance** | Workflow inefficiency, missing standards, approval delays | `context.internal.organizational` |
| 3 | **Technology & Systems** | Legacy systems, missing integration, poor tooling | `context.internal.existing_systems` |
| 4 | **Data & Information** | Data quality issues, incomplete information, inaccessible sources | `context.internal.existing_systems` |
| 5 | **Measurement & Visibility** | Undefined KPIs, no feedback loop, lack of monitoring | `value.tangible` (baseline gaps) |
| 6 | **External & Environment** | Regulatory constraints, market forces, competitor actions | `context.external` |

> **Rule:** Every cause placed in a category must have an evidence tag. If derived from BACCM context, cite `[NODE_BACCM_ANALYZER → context.external/internal.*]` as T2.

### Step 4 — Synthesize Root Cause Statement(s)
Identify 1–3 root causes (not symptoms, not contributing causes):
- Write each as an **actionable declarative sentence**
- Link each to the specific 5 Whys chain that surfaced it
- Rate confidence (HIGH / MEDIUM / LOW) with justification
- Cross-check: does fixing this root cause resolve the BACCM need? Document the reasoning.

---

## Input Contract

```json
{
  "baccm_output": {
    "need_statement":    "string — from NODE_BACCM_ANALYZER.baccm_analysis.need.statement",
    "need_class":        "enum (problem | opportunity)",
    "change_statement":  "string — from NODE_BACCM_ANALYZER.baccm_analysis.change.statement",
    "context_external":  "object — from NODE_BACCM_ANALYZER.baccm_analysis.context.external",
    "context_internal":  "object — from NODE_BACCM_ANALYZER.baccm_analysis.context.internal",
    "clarity_flags":     "object — informs which areas have INSUFFICIENT_INFO"
  },
  "additional_problem_input": "string | null (optional: requester's specific description beyond BACCM need)"
}
```

---

## Processing Rules

1. **Read BACCM first.** Do not begin analysis until `NODE_BACCM_ANALYZER.json` is loaded. If it contains `ESCALATE_FOR_CLARIFICATION`, note this in `analysis_constraints` and proceed using only available information.

2. **Select the correct analysis mode** based on `need.need_class`:
   - `problem` → Root Cause Mode (5 Whys forward)
   - `opportunity` → Barrier Analysis Mode (inverted — "What prevents capture?")

3. **Run at least 2 independent 5 Whys chains** — complex business problems rarely have a single causal thread. If only one chain emerges, explicitly state why and note it as a potential blind spot.

4. **Tag every cause with evidence tier (T1/T2/T3)**:
   - T2: cause is stated in BACCM output or user request
   - T3: cause is INFERRED from context — must include `reasoning_chain` and `confidence`
   - T1: cause is documented in `knowledge_base/` (e.g., a regulation creating the constraint)

5. **Distinguish symptom from root cause in the output.** If the stated problem is already the root cause, explicitly confirm this — do not manufacture additional layers just to appear thorough.

6. **Use BACCM context for Fishbone.** Map BACCM's `context.external.*` and `context.internal.*` directly to the External & Environment and Technology/Process categories. Do not re-analyze context already analyzed by BACCM — reference it.

7. **Apply Fault Tree Analysis only when** `engagement_classification = strategic` AND at least one regulatory item appears in `context.external.regulatory`. FTA is optional for operational engagements.

8. **Stopping rule for opportunity mode:** In Barrier Analysis, identify barriers that are **internal/removable** (these become root causes of the gap) vs. barriers that are **external/fixed** (these become context constraints for the solution). Do not treat external barriers as "root causes" — they are environmental givens.

9. **Evidence Grounding Policy (mandatory):** All assertions comply with `knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md`. No unsourced numbers, no fabricated industry claims. INFERRED causes must show reasoning chain.

---

## Output Format (JSON)

```json
{
  "root_cause_analysis": {

    "analysis_mode": "enum (root_cause | barrier_analysis)",
    "anchored_to_baccm_need": "string — exact quote from NODE_BACCM_ANALYZER.need.statement",
    "anchored_evidence": { "tier": "T2", "source": "NODE_BACCM_ANALYZER → baccm_analysis.need.statement" },

    "analysis_constraints": [
      "string — any limitations due to BACCM ESCALATE state or INSUFFICIENT_INFO areas"
    ],

    "five_whys_chains": [
      {
        "chain_id": "chain_1",
        "chain_label": "string — brief label (e.g., 'Process gap chain')",
        "starting_symptom": "string",
        "levels": [
          {
            "level": 1,
            "question": "Why does [starting_symptom] exist?",
            "answer": "string",
            "category": "enum (People & Organization | Process & Governance | Technology & Systems | Data & Information | Measurement & Visibility | External & Environment)",
            "evidence": {
              "tier": "T1 | T2 | T3",
              "source": "string | null",
              "marker": "INFERRED | null",
              "reasoning_chain": ["array of strings if T3"],
              "confidence": "HIGH | MEDIUM | LOW | null"
            }
          }
        ],
        "stopping_reason": "string — why analysis stopped here (root found / external constraint / circular reasoning)",
        "chain_root_cause": "string — the deepest finding from this chain"
      }
    ],

    "fishbone_categorization": {
      "people_and_organization": [
        { "cause": "string", "evidence": { "tier": "T2|T3", "source": "string" }, "from_chain": "chain_id" }
      ],
      "process_and_governance": [
        { "cause": "string", "evidence": { "tier": "T2|T3", "source": "string" }, "from_chain": "chain_id" }
      ],
      "technology_and_systems": [
        { "cause": "string", "evidence": { "tier": "T2|T3", "source": "string" }, "from_chain": "chain_id" }
      ],
      "data_and_information": [
        { "cause": "string", "evidence": { "tier": "T2|T3", "source": "string" }, "from_chain": "chain_id" }
      ],
      "measurement_and_visibility": [
        { "cause": "string", "evidence": { "tier": "T2|T3", "source": "string" }, "from_chain": "chain_id" }
      ],
      "external_and_environment": [
        { "cause": "string", "evidence": { "tier": "T1|T2|T3", "source": "string" }, "from_chain": "chain_id", "type": "enum (constraint | risk | enabler)" }
      ]
    },

    "fault_tree_summary": "string | null — only populated if FTA was applied (strategic engagement + regulatory context)",

    "root_cause_statements": [
      {
        "rc_id": "RC-1",
        "statement": "string — actionable declarative sentence describing the root cause",
        "category": "enum (People & Organization | Process & Governance | Technology & Systems | Data & Information | Measurement & Visibility | External & Environment)",
        "derived_from_chain": "chain_id",
        "validates_baccm_need": {
          "validates": "boolean",
          "explanation": "string — does fixing this root cause resolve the BACCM need? hop-count?"
        },
        "evidence": {
          "tier": "T2 | T3",
          "source": "string",
          "marker": "INFERRED | null",
          "reasoning_chain": ["if T3"],
          "confidence": "HIGH | MEDIUM | LOW"
        }
      }
    ],

    "barrier_analysis": "object | null — populated only when analysis_mode = barrier_analysis",

    "downstream_handoff": {
      "for_stakeholder_identifier": "string — which stakeholder groups own each root cause category (feeds NODE_STAKEHOLDER_IDENTIFIER step_2)",
      "for_elicitation_planner": "string — which root cause areas need probing in step_3 workshops",
      "for_gap_assessor": "string — how root causes define the AS-IS → TO-BE gaps (feeds step_4)",
      "for_solution_proposer": "string — root causes that the solution MUST address to be valid (feeds step_8)"
    }
  },

  "gate_readiness": {
    "rc1_actionable_statement": "boolean",
    "rc2_linked_to_baccm_need": "boolean",
    "rc3_min_2_whys_chains": "boolean",
    "rc4_fishbone_has_3plus_categories": "boolean",
    "rc5_all_causes_evidence_tagged": "boolean",
    "rc6_mode_correct_for_need_class": "boolean",
    "rc7_no_fabricated_claims": "boolean"
  },

  "next_action": "enum (PROCEED_TO_STEP_2 | REFINE_ROOT_CAUSE_ANALYSIS)",
  "confidence_level": "enum (HIGH | MEDIUM | LOW)",
  "confidence_justification": "string — why this confidence level was assigned"
}
```

---

## Gate Readiness Criteria (gate_1 — shared with NODE_BACCM_ANALYZER)

Step 1 is COMPLETE (for this node) when **all** of the following hold:

- ✓ **`root_cause_statements` has ≥ 1 entry** with an actionable, declarative statement (not a symptom, not vague)
- ✓ **Every root cause validates against BACCM need** — `validates_baccm_need.validates = true` with explanation
- ✓ **≥ 2 independent 5 Whys chains** were run OR single-chain is explicitly justified with blind-spot acknowledgment
- ✓ **Fishbone has ≥ 3 populated categories** (not all causes in one bucket)
- ✓ **Every cause in `five_whys_chains` and `fishbone_categorization` has an evidence tier tag** — no untagged assertions
- ✓ **`analysis_mode` matches `NODE_BACCM_ANALYZER.need.need_class`** — problem → root_cause; opportunity → barrier_analysis
- ✓ **`gate_readiness` object is fully populated** with all 7 boolean checks
- ✓ **Evidence Grounding Policy check passes** — no unsourced numbers, no fabricated claims

If any criterion fails → set `next_action = REFINE_ROOT_CAUSE_ANALYSIS`, log failure to `workspace/feedback_loop/NODE_ROOT_CAUSE_ANALYZER__contradictions.json`, do NOT advance to step_2.

---

## Why This Matters Downstream

| Downstream Node | Depends on RCA for |
|---|---|
| `NODE_STAKEHOLDER_IDENTIFIER` (step_2) | Identifies who owns each root cause category — drives stakeholder mapping |
| `NODE_ELICITATION_PLANNER` (step_3) | Specific questions to probe each root cause chain during workshops |
| `NODE_GAP_ASSESSOR` (step_4) | Root causes define the gap between AS-IS and TO-BE state |
| `NODE_BPMN_ARCHITECT` (step_4–5) | Process-category root causes inform process redesign scope |
| `NODE_SOLUTION_PROPOSER` (step_8) | Solution must provably address ≥1 root cause — RCA is the validation baseline |
| `NODE_IMPACT_RISK_ANALYZER` (step_8) | External & Environment causes from Fishbone feed directly into risk register |
| `NODE_KPI_METRICS_TRACKER` (step_10) | Measurement-category root causes define which KPIs to track post-go-live |

Contradicting or ignoring the root cause analysis after phase_1 baseline lock is treated as a **Change Request** via `NODE_CHANGE_REQUEST_MANAGER`.

---

## References
- [BABOK v3 §10.40 — Root Cause Analysis (IIBA)](https://www.iiba.org/)
- [BABOK v3 §4.1 — Analyze Current State](https://www.iiba.org/)
- [Ishikawa, K. (1968) — Guide to Quality Control — Fishbone Diagram origin]
- [Ohno, T. (1988) — Toyota Production System — 5 Whys origin]
