# BABOK v3 — Techniques ↔ Node Map

Every technique in BABOK v3 Chapter 10 is mapped to the node that operationalizes it in this system. If a technique is *not* listed, no node currently implements it — add a node or extend an existing one.

> **Note on BACCM**: `NODE_BACCM_ANALYZER` operationalizes the **Business Analysis Core Concept Model** from **BABOK v3 §2.1** — which is a *foundational framework*, not a Chapter 10 technique. It underpins **every** technique in the table below. See the node file at `registry/phase_1_initiation/NODE_BACCM_ANALYZER.md` for the 6-step analysis skill and the `core_concept_model_BACCM` entry in `babok_glossary.json`.

| # | Technique | Chapter | Primary Node | Step |
|---|---|---|---|---|
| 1 | Acceptance & Evaluation Criteria | 10.1 | `NODE_BDD_ACCEPTANCE_CRITERIA` | 6 |
| 2 | Backlog Management | 10.2 | `NODE_HANDOFF_PRESENTER`, `NODE_REQUIREMENTS_TRACER` | 9, 6 |
| 3 | Balanced Scorecard | 10.3 | `NODE_KPI_METRICS_TRACKER` | 10 |
| 4 | Benchmarking & Market Analysis | 10.4 | `NODE_AS_IS_MAPPER` (companion) | 4 |
| 5 | Brainstorming | 10.5 | `NODE_ELICITATION_PLANNER` | 3 |
| 6 | Business Capability Analysis | 10.6 | `NODE_GAP_ASSESSOR`, `NODE_SOLUTION_LIMITATION_ASSESSOR` | 4, 10 |
| 7 | Business Cases | 10.7 | `NODE_VALUE_VALIDATOR` | 7 |
| 8 | Business Model Canvas | 10.8 | `NODE_BACCM_ANALYZER` (companion) | 1 |
| 9 | Business Rules Analysis | 10.9 | `NODE_SRS_BUILDER` | 6 |
| 10 | Collaborative Games | 10.10 | `NODE_ELICITATION_PLANNER` | 3 |
| 11 | Concept Modelling | 10.11 | `NODE_ERD_STATE_MODELER` | 5 |
| 12 | Data Dictionary | 10.12 | `NODE_SRS_BUILDER` | 6 |
| 13 | Data Flow Diagrams | 10.13 | `NODE_BPMN_ARCHITECT` | 4–5 |
| 14 | Data Mining | 10.14 | *(not yet wired)* | — |
| 15 | Data Modelling | 10.15 | `NODE_ERD_STATE_MODELER` | 5 |
| 16 | Decision Analysis | 10.16 | `NODE_SOLUTION_PROPOSER`, `NODE_BA_APPROACH_PLANNER` | 8, 0 |
| 17 | Decision Modelling | 10.17 | `NODE_BPMN_ARCHITECT` (companion) | 4–5 |
| 18 | Document Analysis | 10.18 | `NODE_AS_IS_MAPPER` | 4 |
| 19 | Estimation | 10.19 | `NODE_IMPACT_RISK_ANALYZER`, `NODE_BA_APPROACH_PLANNER` | 8, 0 |
| 20 | Financial Analysis | 10.20 | `NODE_VALUE_VALIDATOR` | 7 |
| 21 | Focus Groups | 10.21 | `NODE_ELICITATION_PLANNER` | 3 |
| 22 | Functional Decomposition | 10.22 | `NODE_SRS_BUILDER` | 6 |
| 23 | Glossary | 10.23 | `knowledge_base/07_glossary/` (static) | — |
| 24 | Interface Analysis | 10.24 | `NODE_SEQUENCE_INTERACTION` | 5 |
| 25 | Interviews | 10.25 | `NODE_ACTIVE_LISTENER` | 3 |
| 26 | Item Tracking | 10.26 | `NODE_CHANGE_REQUEST_MANAGER` | middleware |
| 27 | Lessons Learned | 10.27 | `NODE_KPI_METRICS_TRACKER`, `NODE_SOLUTION_LIMITATION_ASSESSOR` | 10 |
| 28 | Metrics and KPIs | 10.28 | `NODE_KPI_METRICS_TRACKER` | 10 |
| 29 | Mind Mapping | 10.29 | `NODE_ELICITATION_PLANNER` (support) | 3 |
| 30 | Non-Functional Requirements Analysis | 10.30 | `NODE_SRS_BUILDER` | 6 |
| 31 | Observation | 10.31 | `NODE_ACTIVE_LISTENER` (companion) | 3 |
| 32 | Organizational Modelling | 10.32 | `NODE_STAKEHOLDER_IDENTIFIER` | 2 |
| 33 | Prioritization | 10.33 | `NODE_INVEST_VERIFIER`, `NODE_BA_APPROACH_PLANNER` | 7, 0 |
| 34 | Process Analysis | 10.34 | `NODE_AS_IS_MAPPER` | 4 |
| 35 | Process Modelling | 10.35 | `NODE_BPMN_ARCHITECT` | 4–5 |
| 36 | Prototyping | 10.36 | `NODE_TO_BE_DESIGNER` (companion) | 4 |
| 37 | Reviews | 10.37 | `NODE_MOM_CONFIRMER` | 3 |
| 38 | Risk Analysis & Management | 10.38 | `NODE_IMPACT_RISK_ANALYZER`, `NODE_SOLUTION_LIMITATION_ASSESSOR` | 8, 10 |
| 39 | Roles and Permissions Matrix | 10.39 | `NODE_RACI_POWER_GRID_MAPPER` | 2 |
| 40 | Root Cause Analysis | 10.40 | `NODE_ROOT_CAUSE_ANALYZER` | 1 |
| 41 | Scope Modelling | 10.41 | `NODE_GAP_ASSESSOR` | 4 |
| 42 | Sequence Diagrams | 10.42 | `NODE_SEQUENCE_INTERACTION` | 5 |
| 43 | Stakeholder List, Map, or Personas | 10.43 | `NODE_STAKEHOLDER_IDENTIFIER` | 2 |
| 44 | State Modelling | 10.44 | `NODE_ERD_STATE_MODELER` | 5 |
| 45 | Survey or Questionnaire | 10.45 | `NODE_ELICITATION_PLANNER` | 3 |
| 46 | SWOT Analysis | 10.46 | `NODE_BACCM_ANALYZER` | 1 |
| 47 | Use Cases and Scenarios | 10.47 | `NODE_BDD_ACCEPTANCE_CRITERIA` | 6 |
| 48 | User Stories | 10.48 | `NODE_INVEST_VERIFIER` | 7 |
| 49 | Vendor Assessment | 10.49 | `NODE_SOLUTION_PROPOSER` (companion) | 8 |
| 50 | Workshops | 10.50 | `NODE_ELICITATION_PLANNER` | 3 |

## Coverage

- **49 / 50** BABOK techniques are wired to nodes (after adding 3 new nodes on 2026-04-24).
- **BABOK v3 tasks**: 26 / 30 covered (86%) — see `coverage_report.md` for auto-generated matrix.
- **Remaining gaps**:
  - Technique 10.14 **Data Mining** — no dedicated analytics node (add one if data-heavy initiatives increase)
  - Task 1.4 **Plan BA Information Management** — kept implicit via `workspace/` layout
  - Task 1.5 **Identify BA Performance Improvements** — partly absorbed into `NODE_KPI_METRICS_TRACKER`
  - Task 2.5 **Manage Stakeholder Collaboration** — partly covered by `NODE_RACI_POWER_GRID_MAPPER`
  - Task 5.4 **Define Requirements Architecture** — partly covered by `NODE_REQUIREMENTS_TRACER` (hierarchy) + `NODE_SRS_BUILDER`

## How to use this table

- When authoring a new node prompt, pick the matching technique and reference its BABOK chapter in the prompt's "Role" section.
- When reviewing an output, cross-check it against the technique's expected outputs from BABOK v3 Chapter 10.
