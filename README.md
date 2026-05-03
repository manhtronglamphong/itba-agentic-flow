# ITBA Digital Twin — Modular Engine Architecture

**Version 2.1** — State-machine orchestrator over a registry of **26 BABOK v3-aligned skill nodes** (86% task coverage), with immutable phase baselines, JSON contracts, and MCP-ready connectors.

---

## 1. Why this architecture?

The v1 system co-located orchestration logic, skill prompts, and runtime artifacts in a single tree. That's fine for documentation but breaks down when Claude Code needs to:

- **Discover skills** — a node registry must be indexable, not nested under phase folders.
- **Enforce contracts** — output schemas should be versioned separately from prompts.
- **Persist state** — a resumable flow needs a canonical state file, not scattered notes.
- **Intercept mid-flow** — a change-request middleware must sit above the phase tree.

v2 splits these four concerns — **core / registry / schema / workspace** — and adds a Python orchestrator that reads `flow_definition.json`, validates every node's output against `node_contracts.json`, and persists progress to `workspace/state.json`.

---

## 2. Directory layout

```
├── core/                          # ENGINE (Python)
│   ├── orchestrator.py            # State-machine brain; Sequential Thinking router
│   ├── state_manager.py           # JSON-backed progress tracker
│   ├── mcp_connectors.py          # Filesystem / GitHub / Jira / Confluence wrappers
│   ├── mcp_config.json            # Connector credentials & allowed paths
│   └── inject_context.py          # One-shot helper; added Context Injection to every node
│
├── registry/                      # SKILL LIBRARY — 26 node prompts (each has YAML front-matter: node_id, phase, step, babok_kas, babok_tasks, babok_techniques)
│   ├── phase_0_planning/          # 1 node  (Step 0)   — BA Planning & Monitoring (KA 1)
│   ├── phase_1_initiation/        # 7 nodes (Steps 1–3) — Elicitation (KA 2) + Strategy (KA 4)
│   ├── phase_2_modeling/          # 12 nodes (Steps 4–7) — Strategy (KA 4) + RADD (KA 5) + Traceability (KA 3)
│   └── phase_3_delivery/          # 6 nodes (Steps 8–10) — Solution + Evaluation (KA 6)
│
├── scripts/                       # MAINTENANCE
│   ├── add_babok_frontmatter.py   # Inject BABOK metadata into every node .md (idempotent)
│   └── coverage_report.py         # Generate knowledge_base/01_babok/coverage_report.md
│
├── schema/                        # CONTRACTS (JSON)
│   ├── input_specs.json           # Shape of an incoming request
│   ├── node_contracts.json        # Output schema per node
│   ├── flow_definition.json       # 10-step state machine: paths, gates, context wiring
│   └── knowledge_mapping.json     # Declarative: node_id -> knowledge_base/ paths to inject
│
├── knowledge_base/                # DOMAIN REFERENCE (read-only, version-controlled)
│   ├── INDEX.md                   # Master guide: what goes where, how nodes access it
│   ├── 01_babok/                  # BABOK v3 techniques + glossary
│   ├── 02_domains/                # Industry verticals (fintech, ecommerce, healthcare, logistics)
│   ├── 03_compliance/             # Regulations (vietnam, global, industry-specific)
│   ├── 04_templates/              # Reusable BRD/SRS/BDD/BPMN/ERD skeletons
│   ├── 05_integrations/           # 3rd-party API references (Stripe, Coinbase, VNPay…)
│   └── 06_case_studies/           # Past project retrospectives
│
├── workspace/                     # RUNTIME DATA (git-ignored in production)
│   ├── context_memory/            # {NODE_ID}.json — each node writes here for the next one to read
│   ├── artifacts/                 # Final BRD.md / SRS.md / *.mermaid / *.feature
│   ├── feedback_loop/             # Step-7 & Step-10 validation results, contradictions
│   ├── state.example.json         # Reference shape for state.json
│   └── pending_change_request.json  # (ephemeral) triggers CR middleware
│
├── CHANGE_REQUEST_HANDLING_GUIDE.md  # GLOBAL MIDDLEWARE — CR decision logic
└── archive/legacy_structure/      # v1 files preserved for history
```

---

## 3. How the state machine runs

Loop inside `core/orchestrator.py`:

```
┌─────────────────────────────────────────────────────────────┐
│  1. READ workspace/state.json  → determine current_step     │
│  2. LOOKUP step in schema/flow_definition.json              │
│  3. READ upstream outputs from workspace/context_memory/    │
│  4. LOAD node prompt from registry/<phase_dir>/<NODE>.md    │
│  5. INVOKE LLM with prompt + context                        │
│  6. VALIDATE output vs schema/node_contracts.json           │
│  7. WRITE output to workspace/context_memory/<NODE>.json    │
│  8. EVALUATE gate criteria from flow_definition.json        │
│     ├─ PASS               → state_manager advances step     │
│     ├─ PENDING_APPROVAL   → halt; wait for approve_gate()   │
│     └─ FAIL               → log to feedback_loop; escalate  │
│  9. LOOP until path complete or halted                      │
└─────────────────────────────────────────────────────────────┘
```

### Middleware interrupt
Before each tick, the orchestrator checks `workspace/pending_change_request.json`. If present:
1. Current step is suspended (logged in `state.interruptions`).
2. Control routes to `NODE_CHANGE_REQUEST_MANAGER` (decision logic in `CHANGE_REQUEST_HANDLING_GUIDE.md`).
3. On resolution (APPROVE / CONDITIONAL / DEFER / REJECT), the flow resumes from where it was — or restarts the affected step if scope changed.

---

## 4. Running the flow (Step 1 → Step 10)

### 4.1 One-shot execution

```python
from core import BrainOrchestrator

orch = BrainOrchestrator()
orch.ingest_request({
    "incoming_request": "Automate order fulfillment; cut 48h cycle to <2h",
    "request_type":     "new_initiative",
    "urgency":          "high",
    "requester": {
        "name":  "Jane Doe",
        "email": "jane@acme.com",
        "role":  "VP Operations"
    }
})
orch.run()
```

### 4.2 Step-by-step with human gates

The flow halts at each gate that requires approval (`gate_3`, `gate_7`, `gate_8`, `gate_10`):

```python
orch.run()                                        # runs Step 1 → halts at gate_3 (MOM sign-off)
orch.approve_gate("gate_3", approver="J.Doe",
                  notes="MOM reviewed; proceed to Phase 2")
orch.run()                                        # runs Step 4–7 → halts at gate_7
orch.approve_gate("gate_7", approver="J.Doe",
                  notes="Phase 2 models validated")
orch.run()                                        # runs Step 8 → halts at gate_8
orch.approve_gate("gate_8", approver="Steering Committee",
                  notes="Solution + risk profile approved")
orch.run()                                        # runs Step 9 → dev handoff → eventually Step 10
```

### 4.3 CLI entry point

```bash
cd "/Users/nu/Desktop/Na - ITBA Agentic Flow"
python3 -m core.orchestrator
```

Reads a default request; for real use, pipe in JSON matching `schema/input_specs.json`.

### 4.4 Step-to-node quick map

| Step | Primary Node | Companion Nodes | Gate | Human Approval |
|------|---|---|---|---|
| **0** | `NODE_BA_APPROACH_PLANNER` | — | gate_0 | no |
| 1 | `NODE_BACCM_ANALYZER` | `NODE_ROOT_CAUSE_ANALYZER` | gate_1 | no |
| 2 | `NODE_STAKEHOLDER_IDENTIFIER` | `NODE_RACI_POWER_GRID_MAPPER` | gate_2 | no |
| 3 | `NODE_MOM_CONFIRMER` | `NODE_ELICITATION_PLANNER`, `NODE_ACTIVE_LISTENER` | gate_3 | **yes (LOCK Phase 1)** |
| 4 | `NODE_GAP_ASSESSOR` | `NODE_AS_IS_MAPPER`, `NODE_TO_BE_DESIGNER` | gate_4 | no |
| 5 | `NODE_ERD_STATE_MODELER` | `NODE_BPMN_ARCHITECT`, `NODE_SEQUENCE_INTERACTION` | gate_5 | no |
| 6 | `NODE_BDD_ACCEPTANCE_CRITERIA` | `NODE_BRD_WRITER`, `NODE_SRS_BUILDER`, **`NODE_REQUIREMENTS_TRACER`** | gate_6 | no |
| 7 | `NODE_VALUE_VALIDATOR` | `NODE_INVEST_VERIFIER` | gate_7 | **yes (LOCK Phase 2)** |
| 8 | `NODE_IMPACT_RISK_ANALYZER` | `NODE_SOLUTION_PROPOSER` | gate_8 | **yes (Steering)** |
| 9 | `NODE_HANDOFF_PRESENTER` | `NODE_CHANGE_REQUEST_MANAGER` (middleware) | gate_9 | no |
| 10 | `NODE_KPI_METRICS_TRACKER` | **`NODE_SOLUTION_LIMITATION_ASSESSOR`** | gate_10 | **yes (close-out)** |

---

## 5. Request types → execution paths

From `schema/flow_definition.json` (v2.1 — every path now starts at step_0 for BA approach planning):

| Request type | Path through steps |
|---|---|
| `new_initiative` | 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 |
| `scope_change` | 0 → 1 → 4 → 5 → 6 → 7 → 8 |
| `bug_fix` | 0 → 4 → 5 → 8 |
| `technical_debt` | 0 → 4 → 5 → 6 → 8 |
| `performance_optimization` | 0 → 1 → 4 → 5 → 8 |

The orchestrator picks the path from the request's `request_type` field.

---

## 6. Immutable baselines

Two baselines lock during the flow. After a baseline locks, no downstream node may contradict it; contradictions escalate instead of being absorbed.

| Baseline | Locked by | After step | Enforces |
|---|---|---|---|
| **Phase 1** | `NODE_MOM_CONFIRMER` | Step 3 gate approval | Confirmed need, stakeholders, success metrics, RACI |
| **Phase 2** | `NODE_VALUE_VALIDATOR` | Step 7 gate approval | BPMN, ERD, SRS, BDD scenarios |

The lock event is recorded in `workspace/state.json → immutable_baselines`.

---

## 7. Change Request middleware

A CR arriving mid-flow is routed through `CHANGE_REQUEST_HANDLING_GUIDE.md`:

```
User drops a request → workspace/pending_change_request.json
       ↓
Orchestrator's pre-tick check detects the file
       ↓
Current step is suspended (logged in state.interruptions)
       ↓
NODE_CHANGE_REQUEST_MANAGER runs:
  1. Classify  (Clarification | In-Scope | Scope Expansion | Bug)
  2. Impact    (effort, cost, schedule, risk vs Phase 1 baseline)
  3. Present 4 options to the decision owner
  4. Record decision  (APPROVE | CONDITIONAL | DEFER | REJECT)
       ↓
Orchestrator resumes:
  - APPROVE   → update baseline delta, re-run affected steps
  - DEFER/REJECT → continue from suspended step
```

Decision owner by CR type (from `flow_definition.json → middleware.escalation_matrix`):
- Clarification → BA (SLA 1d)
- In-Scope → Sponsor (SLA 2d)
- Scope Expansion → Steering Committee (SLA 5d)
- Bug → Tech Lead (SLA 1d)

---

## 7b. Knowledge Base (domain reference)

`knowledge_base/` holds **stable, read-only reference material** that any node can consult. It sits alongside `registry/` (skills), `schema/` (contracts), and `workspace/` (runtime state) so the four concerns stay cleanly separated:

| Concern | Folder | Mutable? |
|---|---|---|
| Skill prompts | `registry/` | Rarely (versioned) |
| I/O contracts | `schema/` | Rarely (versioned) |
| **Domain knowledge** | **`knowledge_base/`** | **Rarely (versioned)** |
| Runtime data | `workspace/` | Every tick |

### How nodes consume KB

Two patterns, both supported:

1. **Declarative injection** (preferred for stable deps) — `schema/knowledge_mapping.json` lists which KB paths each node needs. The orchestrator merges those files with upstream `context_memory/` JSONs during `_gather_context(node_id)`.
2. **Ad-hoc MCP read** — for exploratory tasks, a node can call `mcp__filesystem__read_file("knowledge_base/...")`. The path is whitelisted in `core/mcp_config.json → filesystem.allowed_paths`; the whole `knowledge_base/` is also listed under `read_only_paths` to prevent accidental writes.

### What goes where

| Folder | Content |
|---|---|
| `01_babok/` | BABOK v3 techniques, glossary, Knowledge Areas |
| `02_domains/` | Industry verticals (fintech, ecommerce, healthcare, logistics) |
| `03_compliance/` | Regulations — Vietnam decrees, global (GDPR/PCI/SOC2), industry-specific |
| `04_templates/` | Reusable document skeletons — BRD / SRS / BDD / BPMN / ERD |
| `05_integrations/` | Third-party API references (payment gateways, CRM, messaging) |
| `06_case_studies/` | Past project retrospectives |

See `knowledge_base/INDEX.md` for the master guide, naming conventions, and rules for adding new material.

### Adding new knowledge

1. Drop the file in the right folder (see the table above or `knowledge_base/INDEX.md`).
2. Use naming convention `{topic}.md` (human-readable) or `{topic}.json` (structured).
3. If a specific node should always read it, add an entry in `schema/knowledge_mapping.json`.
4. Update the folder's `README.md` so the table-of-contents stays fresh.

No code changes required — the orchestrator re-reads `knowledge_mapping.json` on every run.

---

## 8. Adding a new skill node

1. **Write the prompt** in `registry/phase_{1|2|3}_{name}/NODE_MYTHING.md` with:
   - Role, BABOK technique, Input Contract, Processing Rules, Output Format, Quality Gate
   - A `## 🔗 Context Injection (Modular Engine)` section (see existing nodes)
2. **Register the output schema** in `schema/node_contracts.json` under key `NODE_MYTHING`.
3. **Wire into the flow** in `schema/flow_definition.json`:
   - Add a step entry (or add as companion to an existing step)
   - Specify `context_inputs`, `context_outputs`, `gate`, `next_step`
4. **(Optional) extend paths** under `execution_paths` so new request types can reach it.

No Python changes required — the orchestrator reads everything from the schema files.

---

## 9. Adding a new MCP connector

In `core/mcp_connectors.py`:
1. Add a `@dataclass` modeled on `FilesystemConnector`.
2. Extend `MCPConnectors.load()` to read its config block from `core/mcp_config.json`.
3. Register it in `MCPConnectors.enabled()`.

Runtime wiring (the `NotImplementedError` stubs) is where you plug in the actual MCP server — e.g. `mcp__github__create_issue` becomes the backing call inside `GitHubConnector.create_issue`.

---

## 10. File inventory

| Count | Kind | Location |
|---|---|---|
| 3  | Python modules | `core/` |
| 1  | Python helper  | `core/inject_context.py` |
| 1  | MCP config     | `core/mcp_config.json` |
| 26 | Node prompts   | `registry/**/*.md` (all with YAML front-matter) |
| 2  | Scripts        | `scripts/add_babok_frontmatter.py`, `scripts/coverage_report.py` |
| 4  | Schemas        | `schema/*.json` (incl. `knowledge_mapping.json`) |
| 3  | Workspace dirs | `workspace/{context_memory,artifacts,feedback_loop}` |
| 1  | State example  | `workspace/state.example.json` |
| 1  | Middleware doc | `CHANGE_REQUEST_HANDLING_GUIDE.md` |
| 6  | KB categories  | `knowledge_base/{01_babok,02_domains,03_compliance,04_templates,05_integrations,06_case_studies}` |
| 1  | KB master idx  | `knowledge_base/INDEX.md` |

Legacy v1 files (BRAIN_ORCHESTRATOR.md, PHASE_ROUTER.md, SYSTEM_FLOW.mermaid, INDEX.md, ORCHESTRATOR_QUICK_REFERENCE.md, README_v1.md) preserved under `archive/legacy_structure/`.

---

## 11. Next steps

The orchestrator's `_invoke_llm()` is a stub. To go live:

1. Wire it to the Anthropic SDK (pass node prompt as system, context as user, set `response_format` to the node's JSON schema).
2. Enable prompt caching on the system prompt (every node prompt is >1k tokens and stable — big cache win).
3. Swap light `_validate_against_schema` for the `jsonschema` library for strict enforcement.
4. Replace the `NotImplementedError` stubs in `mcp_connectors.py` with real MCP server calls.
5. Add `pytest` coverage for `state_manager.py` (resumability) and `orchestrator.py` (path classification, middleware interrupt).

---

## 12. BABOK v3 coverage

The system covers **26 / 30 BABOK v3 tasks (86%)** across the 6 Knowledge Areas. A machine-generated audit lives at `knowledge_base/01_babok/coverage_report.md` — regenerate any time with:

```bash
python3 scripts/coverage_report.py
```

The remaining 4 uncovered tasks are intentional (kept implicit in the runtime layer or absorbed by existing nodes) — see the report for the exact list.

Every node's `.md` file now carries YAML front-matter (`babok_kas`, `babok_tasks`, `babok_techniques`) so the coverage report is always derivable from the registry itself — no hand-maintained mapping table.

---

**BABOK v3 compliant · Claude Code / MCP ready · Version 2.1 · 2026-04-24**
