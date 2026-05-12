# BABOK v3 / BACCM Gap Analysis — Current vs. Target Architecture

**Generated:** 2026-05-12
**Target architecture:** ITBA Agentic Flow — BACCM-First Semantic Redesign v2.0
**Assessor:** Phase 0 — Current State Assessment (per BABOK §6.1)

---

## 0. Executive Summary

The existing ITBA Agentic Flow system has **valuable semantic foundations** (BACCM 6-concept model, evidence grounding policy, BABOK technique mapping) but its **runtime architecture violates several BABOK semantic principles**:

1. **Linear 10-step flow violates** the BABOK principle that *"Knowledge Areas are capability DOMAINS, not sequential phases."*
2. **Phase-based folder structure** (`phase_0_planning/ → phase_3_delivery/`) hard-codes a sequence that should be derived dynamically from a BACCM Frame.
3. **No BACCM Frame Construction blocking gate** — BACCM was retrofitted into Step 1 of an existing flow, not built as the foundational entry point.
4. **Tasks and Techniques are not first-class** — they are bundled inside "nodes" rather than addressable as independent capabilities.
5. **No premature-solutioning detector** — `solution.isSolutionPresumed` semantics partially exist in `NODE_BACCM_ANALYZER` but are not enforced as a system-wide blocking check.
6. **No Perspective adaptation engine** (BABOK Ch.10) — artifacts are formatted identically regardless of delivery context (Agile vs Waterfall vs BPM).
7. **No Underlying Competencies engine** (BABOK Ch.9) — agent behavior is not parameterized by analytical thinking / communication style / interaction mode.
8. **No traceability engine** — `coverage_report.md` is a static script-generated table, not a live BACCM-centric traceability graph.

**Verdict:** The system requires a **structural rebuild** in TypeScript with BACCM at the core. However, ~40% of existing content is **semantically reusable** and should be migrated, not discarded.

---

## 1. BACCM Coverage Map — Which Dimensions Existing Code Serves

| BACCM Dimension | Served by (existing) | Coverage | Semantic Correctness |
|---|---|---|---|
| **Change** | `NODE_BACCM_ANALYZER.baccm_analysis.change`, `NODE_BA_APPROACH_PLANNER.execution_path` | ✅ Partial | ✅ Correct after recent BACCM rewrite |
| **Need** | `NODE_BACCM_ANALYZER.baccm_analysis.need`, `NODE_ROOT_CAUSE_ANALYZER.root_cause_statements` | ✅ Strong | ✅ Correct (`need_class: problem \| opportunity`) |
| **Solution** | `NODE_BACCM_ANALYZER.baccm_analysis.solution`, `NODE_SOLUTION_PROPOSER` | ⚠️ Partial | ⚠️ `primary_proposal = TBD` discipline correct, but no system-wide `isSolutionPresumed` flag |
| **Stakeholder** | `NODE_BACCM_ANALYZER.baccm_analysis.stakeholder`, `NODE_STAKEHOLDER_IDENTIFIER`, `NODE_RACI_POWER_GRID_MAPPER` | ✅ Strong | ⚠️ `StakeholderProfile` lacks `attitude` enum (`Champion / Resistor / Blocker`) |
| **Value** | `NODE_BACCM_ANALYZER.baccm_analysis.value`, `NODE_VALUE_VALIDATOR`, `NODE_KPI_METRICS_TRACKER` | ✅ Strong | ✅ Correct — recent fix prevents fabricated KPI targets |
| **Context** | `NODE_BACCM_ANALYZER.baccm_analysis.context`, `knowledge_base/03_compliance/`, `knowledge_base/02_domains/` | ✅ Strong | ⚠️ Missing `BABOKPerspective` field; missing `deliveryModel` typing |

**Cross-cutting:**
- `EVIDENCE_GROUNDING_POLICY.md` provides T1/T2/T3 evidence tiers that **enrich every BACCM dimension** with provenance — this is novel and valuable, must be preserved.

---

## 2. BABOK Knowledge Area Coverage Map

Existing nodes mapped to the 6 BABOK Knowledge Areas (per `coverage_report.md`):

### KA 1 — Business Analysis Planning and Monitoring (3 / 5)

| BABOK Task | Existing Component | Status | Migration |
|---|---|---|---|
| 1.1 Plan BA Approach | `NODE_BA_APPROACH_PLANNER` | ✅ | **REFACTOR** → `src/agents/knowledge-areas/ba-planning-monitoring/tasks/plan-ba-approach.ts` |
| 1.2 Plan Stakeholder Engagement | `NODE_RACI_POWER_GRID_MAPPER`, `NODE_STAKEHOLDER_IDENTIFIER` | ✅ | **REFACTOR** + split into `plan-stakeholder-engagement.ts` |
| 1.3 Plan BA Governance | `NODE_RACI_POWER_GRID_MAPPER` (partial) | ✅ | **REFACTOR** → `plan-ba-governance.ts` |
| 1.4 Plan Information Management | — | ❌ | **CREATE** → `plan-information-mgmt.ts` |
| 1.5 Identify BA Performance Improvements | `NODE_KPI_METRICS_TRACKER` (partial) | ⚠️ | **CREATE** → `identify-ba-performance.ts` |

### KA 2 — Elicitation and Collaboration (4 / 5)

| BABOK Task | Existing Component | Status | Migration |
|---|---|---|---|
| 2.1 Prepare for Elicitation | `NODE_ELICITATION_PLANNER` | ✅ | **REFACTOR** → `prepare-elicitation.ts` |
| 2.2 Conduct Elicitation | `NODE_ACTIVE_LISTENER` | ✅ | **REFACTOR** → `conduct-elicitation.ts` |
| 2.3 Confirm Elicitation Results | `NODE_MOM_CONFIRMER` | ✅ | **REFACTOR** → `confirm-elicitation.ts` |
| 2.4 Communicate BA Information | `NODE_HANDOFF_PRESENTER` | ✅ | **REFACTOR** → `communicate-ba-info.ts` |
| 2.5 Manage Stakeholder Collaboration | — | ❌ | **CREATE** → `manage-stakeholder-collaboration.ts` (currently absent in registry) |

### KA 3 — Requirements Life Cycle Management (5 / 5)

| BABOK Task | Existing Component | Status | Migration |
|---|---|---|---|
| 3.1 Trace Requirements | `NODE_REQUIREMENTS_TRACER` | ✅ | **REPLACE** → integrated into `src/traceability/baccm-engine.ts` (BACCM-centric, not requirements-only) |
| 3.2 Maintain Requirements | `NODE_REQUIREMENTS_TRACER` | ✅ | **REFACTOR** → `maintain-requirements.ts` |
| 3.3 Prioritize Requirements | `NODE_INVEST_VERIFIER` | ✅ | **REFACTOR** → `prioritize-requirements.ts` (rename — INVEST is a technique, not a task) |
| 3.4 Assess Requirements Changes | `NODE_CHANGE_REQUEST_MANAGER` | ✅ | **REFACTOR** → `assess-changes.ts` |
| 3.5 Approve Requirements | `NODE_MOM_CONFIRMER` (overlap) | ✅ | **REFACTOR** → `approve-requirements.ts` |

### KA 4 — Strategy Analysis (4 / 4)

| BABOK Task | Existing Component | Status | Migration |
|---|---|---|---|
| 4.1 Analyze Current State | `NODE_BACCM_ANALYZER`, `NODE_ROOT_CAUSE_ANALYZER`, `NODE_AS_IS_MAPPER` | ✅ | **REFACTOR** — these 3 nodes contain solid logic but must be **disassembled**: BACCM logic moves to `src/orchestrator/baccm-frame-constructor.ts`; RCA becomes a technique, not a node; AS-IS becomes part of `analyze-current-state.ts` |
| 4.2 Define Future State | `NODE_TO_BE_DESIGNER` | ✅ | **REFACTOR** → `define-future-state.ts` |
| 4.3 Assess Risks | `NODE_IMPACT_RISK_ANALYZER` | ✅ | **REFACTOR** → `assess-risks.ts` |
| 4.4 Define Change Strategy | `NODE_GAP_ASSESSOR`, `NODE_SOLUTION_PROPOSER` (overlap) | ✅ | **REFACTOR** + add `define-change-strategy.ts` + `define-solution-scope.ts` |

### KA 5 — Requirements Analysis and Design Definition (5 / 6)

| BABOK Task | Existing Component | Status | Migration |
|---|---|---|---|
| 5.1 Specify and Model Requirements | `NODE_BDD_ACCEPTANCE_CRITERIA`, `NODE_BPMN_ARCHITECT`, `NODE_BRD_WRITER`, `NODE_ERD_STATE_MODELER`, `NODE_SEQUENCE_INTERACTION`, `NODE_SRS_BUILDER` | ✅ | **REFACTOR** — these are TECHNIQUES bundled as nodes. Split: tasks → `specify-and-model-requirements.ts` (single task); techniques → `src/techniques/analysis/*.ts` |
| 5.2 Verify Requirements | `NODE_INVEST_VERIFIER` | ✅ | **REFACTOR** → `verify-requirements.ts` |
| 5.3 Validate Requirements | `NODE_VALUE_VALIDATOR` | ✅ | **REFACTOR** → `validate-requirements.ts` |
| 5.4 Define Requirements Architecture | — | ❌ | **CREATE** → `define-requirements-architecture.ts` |
| 5.5 Define Design Options | `NODE_SOLUTION_PROPOSER` | ✅ | **REFACTOR** → `define-design-options.ts` |
| 5.6 Analyze Potential Value and Recommend Solution | `NODE_VALUE_VALIDATOR` (overlap) | ✅ | **REFACTOR** → merged into `define-design-options.ts` or split |

### KA 6 — Solution Evaluation (5 / 5)

| BABOK Task | Existing Component | Status | Migration |
|---|---|---|---|
| 6.1 Measure Solution Performance | `NODE_KPI_METRICS_TRACKER` | ✅ | **REFACTOR** → `measure-solution-performance.ts` |
| 6.2 Analyze Performance Measures | `NODE_KPI_METRICS_TRACKER` | ✅ | **REFACTOR** → `analyze-performance-measures.ts` |
| 6.3 Assess Solution Limitations | `NODE_SOLUTION_LIMITATION_ASSESSOR` | ✅ | **REFACTOR** → `assess-solution-limitations.ts` |
| 6.4 Assess Enterprise Limitations | `NODE_SOLUTION_LIMITATION_ASSESSOR` | ✅ | **REFACTOR** → `assess-enterprise-limitations.ts` |
| 6.5 Recommend Actions to Increase Solution Value | `NODE_SOLUTION_LIMITATION_ASSESSOR` | ✅ | **REFACTOR** → `recommend-actions.ts` |

### KA Summary
- **26 / 30 BABOK tasks** currently have coverage (86%)
- **4 tasks** must be **created from scratch**: 1.4, 1.5, 2.5, 5.4
- **No KA agent abstraction** exists — current "nodes" mix task-level and technique-level concerns

---

## 3. Technique Coverage Map — 50 BABOK Techniques

From `babok_techniques.md`: **49 / 50** techniques referenced (Data Mining 10.14 is missing).

**BUT — critical semantic issue:** Techniques are **referenced from nodes** (e.g., "NODE_BACCM_ANALYZER uses 10.46 SWOT") rather than existing as **first-class executable capabilities**. The new architecture requires each technique to be its own module with `applicableWhen` conditions.

### Existing Technique Awareness vs. First-Class Implementation

| Status | Count | Examples |
|---|---|---|
| ✅ **Referenced** in node frontmatter | 49 | All except Data Mining |
| 📝 **Methodologically embedded** in node prompts | ~15 | 5 Whys (in NODE_ROOT_CAUSE), BACCM Canvas (in NODE_BACCM), MoSCoW (in NODE_INVEST), Fishbone (in NODE_ROOT_CAUSE) |
| ❌ **First-class technique module** | 0 | None exist as independent `applicableWhen`-typed selectable techniques |

### Migration: All 50 must become files in `src/techniques/[category]/`
- 10 elicitation techniques
- 21 analysis techniques
- 9 strategy techniques
- 6 requirements-mgmt techniques
- 3 facilitation techniques
- 1 missing: **Data Mining (10.14)** must be created from scratch

---

## 4. Semantic Correctness Assessment

### ✅ What the existing system gets RIGHT
1. **BACCM 6-concept model** — recently rewritten correctly per BABOK §2.1. The 6 concepts (Change/Need/Solution/Stakeholder/Value/Context) are equally necessary, defined in terms of each other, with proper interrelationships. This semantic foundation is correct.
2. **Evidence Grounding Policy** — T1/T2/T3 tiers force every assertion to be sourced or explicitly marked INFERRED. This is **better than what the new prompt prescribes** and should be preserved.
3. **`need_class: problem | opportunity`** — recently added distinction is correct and aligns with BABOK Need definition.
4. **Need-Solution disambiguation** — `user_stated_preference` vs `primary_proposal` correctly separates what the user *asked for* from what the BA should *recommend* (matches BABOK premature-solutioning warning).
5. **Knowledge Base structure** (`knowledge_base/00_governance/`, `/01_babok/`, `/03_compliance/`) — well-organized, preservable as-is.
6. **Change Request middleware** — `CHANGE_REQUEST_HANDLING_GUIDE.md` + interceptor file mechanism is conceptually sound (maps to BABOK 5.4 "Assess Requirements Changes").

### ❌ What the existing system gets WRONG (semantic violations)

| # | Issue | BABOK Principle Violated | Severity |
|---|---|---|---|
| 1 | `flow_definition.json` enforces linear `step_0 → step_10` per request type | "Knowledge Areas are NOT sequential phases" — BABOK §1.5 | **CRITICAL** |
| 2 | `registry/phase_0_planning/ → phase_3_delivery/` folder structure | Same as #1 — phases imply sequence | **CRITICAL** |
| 3 | No BACCM Frame Construction as system entry point | BACCM is the foundational ontology — must be constructed FIRST, before any KA invocation | **CRITICAL** |
| 4 | `solution.isSolutionPresumed` not a system-wide blocking flag | BABOK §2.4 — premature solutioning is the most common BA failure | **HIGH** |
| 5 | Techniques bundled inside nodes (e.g., NODE_BPMN_ARCHITECT == process modeling technique) | BABOK §1.5: "Techniques are context-sensitive tools, NOT owned by any single KA" | **HIGH** |
| 6 | No `BABOKPerspective` (Ch.10) in `context` — all outputs formatted identically | BABOK Ch.10 — perspective adapts artifacts, terminology, granularity | **HIGH** |
| 7 | No `UnderlyingCompetencies` (Ch.9) parameterization | BABOK Ch.9 — competencies shape *how* analysis is conducted | **MEDIUM** |
| 8 | Static `coverage_report.md` instead of live traceability engine | BABOK §5.1 Trace Requirements — traceability must be continuous, not periodic | **MEDIUM** |
| 9 | `BAInformationType` not modeled — confusion between `StakeholderRequest` vs `BusinessNeed` vs `Requirement` | BABOK §2.1 — distinguishing these is foundational | **HIGH** |
| 10 | Python orchestrator scaffold (`core/orchestrator.py`) — never wired up | — | **LOW** (already inert) |
| 11 | Artifacts in `workspace/artifacts/` are filesystem files, not typed `Artifact` objects with BACCM dimensions | BABOK §2.1 — every artifact must answer "Which BACCM dimension does this clarify?" | **HIGH** |
| 12 | No iteration loops modeled — flow is conceptually a DAG | BABOK §1.5 — analysis is iterative, not linear | **MEDIUM** |

### ⚠️ What's ambiguous / acceptable depending on interpretation

| Issue | Interpretation |
|---|---|
| `request_type` (new_initiative / bug_fix / scope_change) drives execution_path | Acceptable as a *hint*, but BACCM Frame should override it. Current design hard-codes the path. |
| 4-phase naming (Planning / Initiation / Modeling / Delivery) | Reasonable as workflow phases for ops-team UX, but should not be confused with BABOK KAs. |

---

## 5. Component-by-Component Migration Path

### 5.1 Core Infrastructure

| Component | Action | Reason |
|---|---|---|
| `core/orchestrator.py` | **DELETE** | Python scaffold; new orchestrator is TypeScript per prompt. CLAUDE.md confirms it was never wired up. |
| `core/state_manager.py` | **DELETE** | Same as above. State becomes typed objects in TypeScript. |
| `core/mcp_connectors.py`, `mcp_config.json` | **EVALUATE** | If MCP is still desired for filesystem reads, port to TS. Otherwise remove. |
| `core/inject_context.py` | **DELETE** | Context injection becomes a typed function in TS. |
| `schema/flow_definition.json` | **DELETE** | Linear flow violates BABOK. BACCM Frame derives KA invocation dynamically. |
| `schema/input_specs.json` | **PRESERVE → port to TS** | Input contract is valid; becomes `RawInput` interface in `src/core/`. |
| `schema/knowledge_mapping.json` | **PRESERVE → port to TS** | Useful runtime config; becomes typed map in TS. Keep `_global.paths` including grounding policy. |
| `schema/node_contracts.json` | **DECOMPOSE** | Per-node contracts become per-task / per-technique TypeScript interfaces. Many "node contracts" map to multiple tasks. |
| `CLAUDE.md` | **REFACTOR** | Operational instructions remain but reference new TS architecture. RULE ZERO (Evidence Grounding) preserved verbatim. |
| `CHANGE_REQUEST_HANDLING_GUIDE.md` | **REFACTOR** | Logic preserved; ported into `src/agents/.../assess-changes.ts`. |

### 5.2 Registry (26 nodes → distributed into KA Agents, Tasks, and Techniques)

**Disassembly principle:** Each existing node typically contains 3 layers of concern that must be separated:
- **Task** (BABOK §X.Y task it implements)
- **Technique(s)** (BABOK Ch.10 techniques applied)
- **Output Contract** (becomes an `Artifact` type)

Example: `NODE_BACCM_ANALYZER.md` →
- **Task**: `analyze-current-state.ts` (KA: StrategyAnalysis, §6.3.1) — Note: BACCM Frame Construction itself is **not** a task; it is the orchestrator's entry-gate.
- **Technique used**: Business Model Canvas (`business-model-canvas.ts`), SWOT (`swot-analysis.ts`)
- **Output Artifact**: `CurrentStateAssessment` + BACCM Frame mutations

| Phase Folder | Node | Disassembly Plan |
|---|---|---|
| `phase_0_planning/` | `NODE_BA_APPROACH_PLANNER` | → Task `plan-ba-approach.ts` (BAPM 3.1) |
| `phase_1_initiation/` | `NODE_BACCM_ANALYZER` | → Logic moves to `src/orchestrator/baccm-frame-constructor.ts`. Technique mappings (BMC, SWOT) become technique modules. |
| `phase_1_initiation/` | `NODE_ROOT_CAUSE_ANALYZER` | → Technique `root-cause-analysis.ts` (§10.27/10.40). NOT a task — RCA is invoked by `analyze-current-state.ts` when needed. |
| `phase_1_initiation/` | `NODE_STAKEHOLDER_IDENTIFIER` | → Task `plan-stakeholder-engagement.ts` (BAPM 3.2) + Technique `stakeholder-list-map-personas.ts` (§10.30.1). Note: in target schema, this becomes a Task in BAPM, NOT a separate "node" |
| `phase_1_initiation/` | `NODE_RACI_POWER_GRID_MAPPER` | → Technique `roles-and-permissions.ts` (§10.28) — invoked by `plan-ba-governance.ts` |
| `phase_1_initiation/` | `NODE_ELICITATION_PLANNER` | → Task `prepare-elicitation.ts` (E&C 4.1) |
| `phase_1_initiation/` | `NODE_ACTIVE_LISTENER` | → Task `conduct-elicitation.ts` (E&C 4.2) + Technique `interviews.ts` (§10.17) |
| `phase_1_initiation/` | `NODE_MOM_CONFIRMER` | → Task `confirm-elicitation.ts` (E&C 4.3) + Task `approve-requirements.ts` (RLCM 5.5) |
| `phase_2_modeling/` | `NODE_AS_IS_MAPPER` | → Used by `analyze-current-state.ts` (SA 6.3.1). Underlying techniques: `process-analysis.ts` (§10.23), `document-analysis.ts` (§10.12) |
| `phase_2_modeling/` | `NODE_TO_BE_DESIGNER` | → Task `define-future-state.ts` (SA 6.3.2) |
| `phase_2_modeling/` | `NODE_GAP_ASSESSOR` | → Used by `define-change-strategy.ts` (SA 6.3.4) |
| `phase_2_modeling/` | `NODE_BPMN_ARCHITECT` | → Technique `process-modeling.ts` (§10.24) |
| `phase_2_modeling/` | `NODE_ERD_STATE_MODELER` | → Technique `data-modeling.ts` (§10.11) + `state-modeling.ts` (§10.31) |
| `phase_2_modeling/` | `NODE_SEQUENCE_INTERACTION` | → Technique `sequence-diagrams.ts` (§10.30) |
| `phase_2_modeling/` | `NODE_BRD_WRITER` | → Artifact generator; not a task in the new model (BRD is an output of `specify-and-model-requirements.ts`) |
| `phase_2_modeling/` | `NODE_SRS_BUILDER` | → Same as BRD — an artifact format, not a task |
| `phase_2_modeling/` | `NODE_BDD_ACCEPTANCE_CRITERIA` | → Technique `acceptance-evaluation-criteria.ts` (§10.1) |
| `phase_2_modeling/` | `NODE_REQUIREMENTS_TRACER` | → Replaced by `src/traceability/baccm-engine.ts` (live engine, not periodic node) |
| `phase_2_modeling/` | `NODE_INVEST_VERIFIER` | → Task `verify-requirements.ts` (RADD 7.2) using `prioritization.ts` (§10.22) + INVEST checklist embedded |
| `phase_2_modeling/` | `NODE_VALUE_VALIDATOR` | → Task `validate-requirements.ts` (RADD 7.3) + Task `analyze-potential-value.ts` (RADD 7.6) |
| `phase_3_delivery/` | `NODE_IMPACT_RISK_ANALYZER` | → Task `assess-risks.ts` (SA 6.3.3) using technique `risk-analysis-assessment.ts` (§10.27.1) |
| `phase_3_delivery/` | `NODE_SOLUTION_PROPOSER` | → Task `define-design-options.ts` (RADD 7.5) |
| `phase_3_delivery/` | `NODE_HANDOFF_PRESENTER` | → Task `communicate-ba-info.ts` (E&C 4.4) |
| `phase_3_delivery/` | `NODE_CHANGE_REQUEST_MANAGER` | → Task `assess-changes.ts` (RLCM 5.4) |
| `phase_3_delivery/` | `NODE_KPI_METRICS_TRACKER` | → Tasks `measure-solution-performance.ts` (SE 8.1) + `analyze-performance-measures.ts` (SE 8.2) |
| `phase_3_delivery/` | `NODE_SOLUTION_LIMITATION_ASSESSOR` | → Tasks `assess-solution-limitations.ts` (SE 8.3) + `assess-enterprise-limitations.ts` (SE 8.4) + `recommend-actions.ts` (SE 8.5) |

### 5.3 Knowledge Base

| Folder | Action | Reason |
|---|---|---|
| `knowledge_base/00_governance/EVIDENCE_GROUNDING_POLICY.md` | **PRESERVE 100%** | Cross-cutting policy; auto-injected into every agent. New code references same file. |
| `knowledge_base/01_babok/babok_glossary.json` | **PRESERVE + port to TS** | Becomes `src/core/babok-glossary.ts` typed constant. Used by all agents. |
| `knowledge_base/01_babok/babok_techniques.md` | **PRESERVE** as human-readable reference. Code uses TS technique modules. |
| `knowledge_base/01_babok/coverage_report.md` | **DELETE** | Replaced by live traceability engine output. Static report is stale by construction. |
| `knowledge_base/02_domains/` | **PRESERVE** as domain context library |
| `knowledge_base/03_compliance/` | **PRESERVE** — referenced by `ContextDimension.regulatoryConstraints` |
| `knowledge_base/04_templates/` | **REFACTOR** — templates become TS artifact generators in `src/artifacts/types/` |
| `knowledge_base/05_integrations/` | **PRESERVE** as integration reference |
| `knowledge_base/06_case_studies/` | **PRESERVE** as T1 evidence source |

### 5.4 Workspace

| Path | Action | Reason |
|---|---|---|
| `workspace/state.json` + `state.example.json` | **REFACTOR** | Becomes typed `SystemState` object persisted via TS. |
| `workspace/context_memory/*.json` | **PRESERVE format conceptually** | Becomes `BACCMFrame` snapshots per artifact. Existing files retained as migration baseline. |
| `workspace/artifacts/` | **PRESERVE** as filesystem output location for human-consumable deliverables (BRD.md, etc.) |
| `workspace/feedback_loop/` | **PRESERVE** for grounding violation logs |

### 5.5 Archived Legacy

| Path | Action |
|---|---|
| `archive/legacy_structure/` | **LEAVE ALONE** — already archived, no impact on new system |

---

## 6. What Must Be Created From Scratch

These have **no existing counterpart** and must be built per the prompt:

### Core (Phase 1)
- `src/core/baccm-ontology.ts` — 6 BACCM dimensions, BACCMFrame, BACCMCompleteness, BAInformationType, KnowledgeArea types
- `src/core/babok-task-contract.ts` — `BABOKTask` interface
- `src/core/babok-technique-contract.ts` — `BABOKTechnique` interface
- `src/core/babok-artifact-contract.ts` — `Artifact` interface

### Orchestrator (Phase 2)
- `src/orchestrator/baccm-frame-constructor.ts` — extracts/infers BACCM dimensions from raw input
- `src/orchestrator/baccm-completeness-validator.ts` — checks `canProceed` and generates clarifications
- `src/orchestrator/perspective-adapter.ts` — Ch.10 perspective mapping (currently absent)
- `src/orchestrator/underlying-competency-engine.ts` — Ch.9 competencies (currently absent)
- `src/orchestrator/execution-planner.ts` — dynamic plan from BACCM Frame
- `src/orchestrator/reasoning-engine.ts` — assembles all of the above

### KA Agents (Phase 3)
6 agent files + ~36 task files. Most tasks have **existing logic** in nodes to migrate, but **4 tasks must be created from scratch**: 1.4, 1.5, 2.5, 5.4.

### Techniques (Phase 4)
50 technique files. Most have **methodological content** in node MDs to extract. **1 missing entirely**: Data Mining (§10.14).

### Artifacts (Phase 5)
- `src/artifacts/registry.ts` + 15+ artifact type files with `baccmDimensionsAddressed` mapping

### Traceability (Phase 6)
- `src/traceability/baccm-engine.ts`, `graph-model.ts` — live engine replacing static `coverage_report.md`

### Examples & Tests (Phase 7)
- 3 reasoning walkthroughs
- Test suite (orchestrator, agents, techniques, traceability)

### Build infrastructure (NEW)
- `package.json`, `tsconfig.json`, lint/format config, test runner — **currently no Node.js/TS setup exists**

---

## 7. Cross-Cutting Preservation Decisions

These items transcend any single component and must survive the migration:

1. **EVIDENCE_GROUNDING_POLICY** (`knowledge_base/00_governance/`) — referenced by every agent. Mechanism: typed `EvidenceTier = 'T1' | 'T2' | 'T3'` in core, with `Evidence` interface attached to every assertion.
2. **BACCM 6-concept semantic correctness** — current implementation in `NODE_BACCM_ANALYZER.md` is the gold reference. Port verbatim into `src/core/baccm-ontology.ts` comments + `src/orchestrator/baccm-frame-constructor.ts` logic.
3. **`need_class: problem | opportunity`** distinction — port directly into `NeedDimension`.
4. **`user_stated_preference` vs `primary_proposal`** discipline — port into `SolutionDimension` as `isSolutionPresumed` mechanic.
5. **Change Request middleware semantics** — preserve as `assess-changes.ts` task with interrupt detection in orchestrator.
6. **Vietnamese-language compatibility** — current system is bilingual (Vietnamese requests, English structure). TS code should keep prompts/output structure language-agnostic.

---

## 8. Risks and Open Questions

| # | Risk / Question | Mitigation |
|---|---|---|
| 1 | Migrating 26 nodes to ~36 tasks + 50 techniques is a large surface area | Phase by phase per prompt's "FILE CREATION ORDER" |
| 2 | TypeScript runtime is new to this project — no `package.json` yet | Phase 1 first file creates `package.json` + `tsconfig.json` as a precondition |
| 3 | Existing `workspace/context_memory/NODE_BACCM_ANALYZER.json` follows old schema | Write a one-shot migration script when Phase 6 traceability engine lands; until then treat existing context as T2 evidence |
| 4 | Grounding policy may need TypeScript representation, not just markdown reference | Create `src/core/evidence-grounding.ts` as auxiliary file referenced by all assertion-producing code |
| 5 | The prompt says "all 50 BABOK techniques" — but coverage_report shows only 49 in registry (10.14 missing) | Create Data Mining technique from scratch with proper applicableWhen conditions |
| 6 | BABOK §10.X numbering in the prompt differs slightly from coverage_report.md | Cross-check chapter numbers when implementing each technique; the prompt's numbering takes precedence |
| 7 | The new design implies eventual deletion of `core/`, `registry/`, `schema/flow_definition.json` — irreversible | Keep them physically in place during migration; only delete after Definition of Done is met and tests pass |

---

## 9. Recommended Migration Sequence

Strictly follow the prompt's **FILE CREATION ORDER** (§"FILE CREATION ORDER"):

1. **Phase 0** ← **this file** (DONE upon save)
2. **Phase 1: Ontology** — 4 core type files + project infrastructure (`package.json`, `tsconfig.json`)
3. **Phase 2: Orchestrator** — 6 files, assembling toward `reasoning-engine.ts`
4. **Phase 3: KA Agents** — agents in this order: BAPM → E&C → RLCM → SA → RADD → SE
5. **Phase 4: Technique Registry** — 50 techniques + selector
6. **Phase 5: Artifacts** — 16 files
7. **Phase 6: Traceability** — 2 files
8. **Phase 7: Examples + Tests** — walkthroughs + test suite

**Gate before each phase:** Confirm prior phase compiles, types check, and (for orchestrator+) the BACCM Quick Assessment block appears in test outputs.

---

## 10. Verdict — Proceed to Phase 1?

**Yes.** The gap analysis is complete. The system has:
- 12 critical semantic violations identified, with concrete migration paths
- ~40% of content semantically reusable (BACCM model, evidence policy, knowledge base)
- ~60% requiring structural rewrite into TypeScript with BACCM-first reasoning
- Clear file creation sequence aligned with the prompt

**Blocking conditions cleared:**
- ✅ Current state assessed per BABOK §6.1
- ✅ BACCM coverage mapped (all 6 dimensions identified in existing system)
- ✅ KA coverage mapped (26 / 30 tasks have prior art; 4 to create)
- ✅ Technique coverage mapped (49 / 50 referenced; 1 to create from scratch)
- ✅ Semantic correctness assessed (12 violations + 6 correct foundations)
- ✅ Migration path per component documented

**Next file to create:** `package.json` + `tsconfig.json` (infrastructure precondition), then `src/core/baccm-ontology.ts` (Phase 1 foundation).
