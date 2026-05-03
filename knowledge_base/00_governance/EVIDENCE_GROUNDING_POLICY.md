# EVIDENCE GROUNDING POLICY — The "No-Speculation" Rule

> **This is a FOUNDATIONAL policy applied to every node and every orchestrator decision.**
> It is injected via `schema/knowledge_mapping.json → _global.paths` and MUST be re-read at the start of every node's execution.

**Owner**: ITBA Digital Twin Governance · **Effective**: 2026-04-24 · **Status**: MANDATORY

---

## 0. The Rule (one line)

> **Every assertion produced by this system must carry either (A) an explicit evidence citation OR (B) an explicit `INFERRED` marker with a reasoning chain. No unmarked assertion is permitted.**

An "assertion" means any claim of fact, number, recommendation, directive, inference, or forecast — anything a reader could act on.

---

## 1. Why this matters

1. **Compounding error.** BA outputs feed each other across 10 steps. If Step 1 invents a market number, Step 10 inherits that lie as "proven fact."
2. **Sponsor sign-off at gate_3 / gate_7 is legally meaningful** — approving a baseline containing fabricated data exposes the sponsor.
3. **LLM hallucination risk is real** — the orchestrator engine is an LLM; plausible-sounding numbers are easy to generate and hard to catch later.
4. **Credibility blast-radius.** One fabricated statistic caught by an exec destroys trust in the entire pipeline.
5. **Traceability is a BABOK discipline.** `NODE_REQUIREMENTS_TRACER` cannot trace what has no source.

---

## 2. Evidence Tiers

Every assertion falls into exactly one tier. Higher-tier sources are preferred.

| Tier | Name | Source types | Citation example |
|---|---|---|---|
| **T1** | Authoritative | BABOK v3, official laws/circulars, ISO/IEEE standards, files in `knowledge_base/` | `[BABOK v3 §2.1]`, `[KB: 03_compliance/vietnam/decree_52_2024.md]`, `[Luật Chứng khoán 2019 Art. 4]` |
| **T2** | Contextual | Upstream node outputs, user-provided request content, artifacts in `workspace/` | `[NODE_BA_APPROACH_PLANNER → approach_type]`, `[request.incoming_request]`, `[workspace/artifacts/BRD.md §2.3]` |
| **T3** | Inferred (marked) | Logical derivation from T1/T2 evidence, or reasoned hypothesis when T1/T2 silent | `[INFERRED from T1+T2: <reasoning chain>; confidence: MED]` |
| **❌ Forbidden** | Fabrication | Made-up numbers, guessed statistics, pattern-matched plausible-sounding claims | — (must not appear) |

---

## 3. Citation Format Standard

### Inline citation (preferred)
Use square-bracket suffix after the assertion:

```
"Thị trường CCQ Việt Nam đạt 82,500 tỷ VND NAV cuối 2023 [Source: UBCKNN Annual Report 2023, p. 47]."
```

### Evidence field (structured outputs)
In JSON outputs, attach a sibling `evidence` field:

```json
{
  "claim": "Thị trường CCQ tăng 18% YoY",
  "evidence": {
    "tier": "T1",
    "source": "UBCKNN Annual Report 2023, p. 47",
    "url_or_path": "https://ssc.gov.vn/…",
    "retrieved_at": "2026-04-24"
  }
}
```

### Evidence quote (for request-derived claims)
For claims derived from user input or upstream nodes:

```json
{
  "claim": "Request type is new_initiative",
  "evidence": {
    "tier": "T2",
    "source": "request.request_type",
    "quote": "\"request_type\": \"new_initiative\""
  }
}
```

### INFERRED marker (for reasoned hypotheses)
When T1/T2 evidence is unavailable but the inference is defensible:

```json
{
  "claim": "MoMo likely needs a Distribution Agent agreement",
  "evidence": {
    "tier": "T3",
    "marker": "INFERRED",
    "reasoning_chain": [
      "Luật Chứng khoán 2019 Art. 86 requires distribution license [T1]",
      "Request does not mention MoMo holding such license [T2: request body]",
      "Therefore either MoMo applies for license or works through Distribution Agent"
    ],
    "confidence": "MEDIUM",
    "promoted_to_elicitation": true
  }
}
```

`confidence` ∈ {HIGH, MEDIUM, LOW}.
If `LOW`, the inference MUST also appear in `clarity_flags.requires_elicitation`.

---

## 4. What needs citation vs. what doesn't

### ✅ DOES need citation
- Market sizes, growth rates, penetration statistics
- Competitor feature claims ("Finhay has 500K users")
- Regulatory requirements (must cite specific law/article/circular number)
- Industry norms ("most Vietnamese banks require…")
- Specific company practices
- Financial targets claimed as "industry standard"
- User behavior claims not derived from inputs
- Historical events or precedents
- Any specific number, percentage, or dollar figure

### ⚪ Does NOT need citation
- Definitions already present in BABOK glossary (node can assume reader has it)
- Direct quotes or facts from the current `workspace/state.json → request`
- Logical derivations from explicitly cited inputs (trivially derivable)
- Methodological steps defined in the node's own prompt
- Standard structural facts ("SWOT has 4 quadrants")

### ⚠️ Grey area — err on the side of citing
- "Common sense" claims about a domain (cite or mark INFERRED)
- Generic industry claims ("fintech usually…") — mark INFERRED at minimum

---

## 5. Red-Flag Self-Check (run before writing output)

Every node MUST scan its draft output for these patterns and either fix or mark them:

| Red-flag pattern | Example | Required action |
|---|---|---|
| Unsourced number | "500,000 users in 12 months" | Cite target methodology OR mark INFERRED |
| Unsourced percentage | "≥ 98% success rate" | Cite benchmark OR mark INFERRED |
| Vague quantifier | "most", "usually", "often", "many" | Replace with sourced figure OR mark INFERRED |
| Competitor claim | "Finhay has X feature" | Cite source OR remove |
| Regulation claim | "Luật yêu cầu X" | Cite article/circular number |
| Market statement | "Thị trường đang tăng trưởng" | Cite report OR mark INFERRED |
| Timing claim | "T+2 settlement" | Cite regulation/standard |
| Named-entity claim | "VinaCapital manages X" | Cite source |
| Best-practice claim | "Industry best practice is X" | Cite standard/framework |
| Default-value claim | "Baseline is 0" | OK if trivially derivable (new feature → no prior baseline) |

---

## 6. Inference Protocol (when T1/T2 are silent)

Only use `INFERRED` when a reasoned answer is needed AND authoritative sources are genuinely unavailable in this run's context.

**Required fields when marking INFERRED:**
1. `reasoning_chain` — at least 2 premises leading to the inference
2. `confidence` — HIGH / MEDIUM / LOW
3. `promoted_to_elicitation` — boolean. If confidence is not HIGH, must be `true`
4. `dependency_on_T1_T2` — which T1/T2 sources, if any, the inference rests on

**Confidence heuristics:**
- **HIGH** — logical necessity given cited inputs (e.g., "request_type=new_initiative ⇒ execution_path=0→10" is HIGH because `flow_definition.json` defines it)
- **MEDIUM** — reasoned hypothesis defensible from context but not forced
- **LOW** — guess that needs human confirmation; MUST be elicited before baseline lock

---

## 7. Orchestrator Responsibilities

Before advancing any gate, the orchestrator MUST:

1. **Scan the node's output** for assertions matching red-flag patterns in §5.
2. **Verify each flagged assertion** has either a citation or an `INFERRED` marker with reasoning chain.
3. **On violation**:
   - Write violation record to `workspace/feedback_loop/<NODE_ID>__grounding_violations.json`
   - Set gate status to `FAIL`
   - Return the output to the node for revision (do not advance)
4. **At human-approval gates (gate_3, gate_7, gate_8, gate_10)**:
   - Surface an **"Evidence Summary"** to the sponsor: count of T1/T2/T3 claims, list of `INFERRED` items still pending elicitation.
   - Sponsor cannot sign off without seeing this summary.

Violation record schema:
```json
{
  "node_id": "string",
  "step": number,
  "detected_at": "ISO8601",
  "violations": [
    {
      "field_path": "baccm_analysis.context.market[2]",
      "claim": "Thị trường CCQ đạt 80,000 tỷ VND",
      "violation_type": "unsourced_number",
      "suggested_fix": "Cite UBCKNN annual report OR mark INFERRED with reasoning"
    }
  ]
}
```

---

## 8. Node Responsibilities

Every node's prompt MUST:

1. **Acknowledge this policy** in its "Role" or "Processing Rules" section: *"All output complies with `knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md`."*
2. **Emit evidence fields alongside claims** per the JSON schema in §3.
3. **Self-check before emitting** using the red-flag table in §5.
4. **Prefer T1 > T2 > T3.** Only drop to T3 when T1/T2 are silent.
5. **Never silently promote T3 to T1/T2** — if you inferred it, it stays `INFERRED`.

---

## 9. Examples — Good vs. Bad

### ❌ Bad (current state, before policy)
```json
{
  "market_insight": "Thị trường CCQ Việt Nam đang tăng trưởng mạnh, đạt khoảng 80,000 tỷ VND và dự kiến tăng lên 150,000 tỷ vào 2026. Khoảng 3-5% dân số Việt Nam tham gia đầu tư quỹ."
}
```
**Violations**: 3 unsourced numbers (80,000 tỷ; 150,000 tỷ; 3–5%), vague qualifier "mạnh", unsourced forecast.

### ✅ Good (after policy)
```json
{
  "market_insight": {
    "claim": "Thị trường quỹ mở Việt Nam có tiềm năng tăng trưởng — tỷ lệ người dân đầu tư quỹ thấp hơn đáng kể so với thị trường phát triển.",
    "evidence": [
      {
        "tier": "T3",
        "marker": "INFERRED",
        "reasoning_chain": [
          "Knowledge base does not currently contain official UBCKNN market-size figures [T1 gap]",
          "Request does not provide market data [T2 gap]",
          "Vietnamese retail investment penetration is a topic discussed in fintech media but no authoritative figure injected here"
        ],
        "confidence": "LOW",
        "promoted_to_elicitation": true,
        "elicitation_question": "Sponsor cung cấp số liệu UBCKNN/FiinGroup về quy mô thị trường CCQ và tỷ lệ penetration (benchmark nào MoMo đang so sánh?)"
      }
    ]
  }
}
```

---

## 10. Retrofitting Existing Outputs

When a prior node's output is found to contain ungrounded claims:

1. Do NOT silently rewrite.
2. Create a sibling file: `workspace/context_memory/<NODE_ID>__grounding_revision.json`
3. List each violating claim with either (a) post-hoc citation or (b) demotion to `INFERRED`.
4. If baselines have already locked (phase_1 after gate_3, phase_2 after gate_7), treat the revision as a **Change Request** via `NODE_CHANGE_REQUEST_MANAGER`.

---

## 11. Exemption Process

If a node genuinely cannot ground an assertion (e.g., urgent request, knowledge base gap), it MUST:
1. Emit the claim with `INFERRED` + `confidence: LOW`
2. Add to `clarity_flags.requires_elicitation`
3. Flag in the handoff to `NODE_ELICITATION_PLANNER` (step_3) for real-world verification

There is no other exemption. "I didn't have time to cite" is not an accepted reason.

---

## 12. Summary Checklist (for every node output)

- [ ] Every number has a source OR is marked INFERRED
- [ ] Every regulation claim cites the specific article/circular
- [ ] Every competitor/market claim has a T1 citation OR INFERRED marker
- [ ] Every "usually / most / often" has been replaced or marked
- [ ] INFERRED items with LOW confidence are promoted to `clarity_flags.requires_elicitation`
- [ ] Evidence tier is correctly assigned (T1/T2/T3)
- [ ] Sponsor-visible summary of evidence tiers is available at human-approval gates

---

**Enforcement**: This policy is machine-checkable. The orchestrator's gate evaluator scans every output for §5 red flags before passing a gate. Violations block advancement.
