# BABOK v3 Coverage Report

_Generated from `registry/**/NODE_*.md` front-matter on 2026-04-24._

**Overall coverage:** 26 / 30 tasks (86%)  ·  **Nodes scanned:** 26

## KA 1 — Business Analysis Planning and Monitoring  —  3 / 5 tasks covered

| Task | Name | Covered by | Status |
|---|---|---|---|
| **1.1** | Plan Business Analysis Approach | `NODE_BA_APPROACH_PLANNER` | ✅ |
| **1.2** | Plan Stakeholder Engagement | `NODE_RACI_POWER_GRID_MAPPER`, `NODE_STAKEHOLDER_IDENTIFIER` | ✅ |
| **1.3** | Plan Business Analysis Governance | `NODE_RACI_POWER_GRID_MAPPER` | ✅ |
| **1.4** | Plan Business Analysis Information Management | — | ❌ MISSING |
| **1.5** | Identify Business Analysis Performance Improvements | — | ❌ MISSING |

## KA 2 — Elicitation and Collaboration  —  4 / 5 tasks covered

| Task | Name | Covered by | Status |
|---|---|---|---|
| **2.1** | Prepare for Elicitation | `NODE_ELICITATION_PLANNER` | ✅ |
| **2.2** | Conduct Elicitation | `NODE_ACTIVE_LISTENER` | ✅ |
| **2.3** | Confirm Elicitation Results | `NODE_MOM_CONFIRMER` | ✅ |
| **2.4** | Communicate Business Analysis Information | `NODE_HANDOFF_PRESENTER` | ✅ |
| **2.5** | Manage Stakeholder Collaboration | — | ❌ MISSING |

## KA 3 — Requirements Life Cycle Management  —  5 / 5 tasks covered

| Task | Name | Covered by | Status |
|---|---|---|---|
| **3.1** | Trace Requirements | `NODE_REQUIREMENTS_TRACER` | ✅ |
| **3.2** | Maintain Requirements | `NODE_REQUIREMENTS_TRACER` | ✅ |
| **3.3** | Prioritize Requirements | `NODE_INVEST_VERIFIER` | ✅ |
| **3.4** | Assess Requirements Changes | `NODE_CHANGE_REQUEST_MANAGER` | ✅ |
| **3.5** | Approve Requirements | `NODE_MOM_CONFIRMER` | ✅ |

## KA 4 — Strategy Analysis  —  4 / 4 tasks covered

| Task | Name | Covered by | Status |
|---|---|---|---|
| **4.1** | Analyze Current State | `NODE_BACCM_ANALYZER`, `NODE_ROOT_CAUSE_ANALYZER`, `NODE_AS_IS_MAPPER` | ✅ |
| **4.2** | Define Future State | `NODE_TO_BE_DESIGNER` | ✅ |
| **4.3** | Assess Risks | `NODE_IMPACT_RISK_ANALYZER` | ✅ |
| **4.4** | Define Change Strategy | `NODE_GAP_ASSESSOR`, `NODE_SOLUTION_PROPOSER` | ✅ |

## KA 5 — Requirements Analysis and Design Definition  —  5 / 6 tasks covered

| Task | Name | Covered by | Status |
|---|---|---|---|
| **5.1** | Specify and Model Requirements | `NODE_BDD_ACCEPTANCE_CRITERIA`, `NODE_BPMN_ARCHITECT`, `NODE_BRD_WRITER`, `NODE_ERD_STATE_MODELER`, `NODE_SEQUENCE_INTERACTION`, `NODE_SRS_BUILDER` | ✅ |
| **5.2** | Verify Requirements | `NODE_INVEST_VERIFIER` | ✅ |
| **5.3** | Validate Requirements | `NODE_VALUE_VALIDATOR` | ✅ |
| **5.4** | Define Requirements Architecture | — | ❌ MISSING |
| **5.5** | Define Design Options | `NODE_SOLUTION_PROPOSER` | ✅ |
| **5.6** | Analyze Potential Value and Recommend Solution | `NODE_VALUE_VALIDATOR` | ✅ |

## KA 6 — Solution Evaluation  —  5 / 5 tasks covered

| Task | Name | Covered by | Status |
|---|---|---|---|
| **6.1** | Measure Solution Performance | `NODE_KPI_METRICS_TRACKER` | ✅ |
| **6.2** | Analyze Performance Measures | `NODE_KPI_METRICS_TRACKER` | ✅ |
| **6.3** | Assess Solution Limitations | `NODE_SOLUTION_LIMITATION_ASSESSOR` | ✅ |
| **6.4** | Assess Enterprise Limitations | `NODE_SOLUTION_LIMITATION_ASSESSOR` | ✅ |
| **6.5** | Recommend Actions to Increase Solution Value | `NODE_SOLUTION_LIMITATION_ASSESSOR` | ✅ |

## Reverse Index — Node → BABOK Tasks

| Node | Phase | Step | KAs | Tasks |
|---|---|---|---|---|
| `NODE_BA_APPROACH_PLANNER` | phase_0_planning | 0 | 1 | 1.1 Plan Business Analysis Approach |
| `NODE_BACCM_ANALYZER` | phase_1_initiation | 1 | 4 | 4.1 Analyze Current State |
| `NODE_ROOT_CAUSE_ANALYZER` | phase_1_initiation | 1 | 4 | 4.1 Analyze Current State |
| `NODE_RACI_POWER_GRID_MAPPER` | phase_1_initiation | 2 | 1 | 1.2 Plan Stakeholder Engagement<br/>1.3 Plan Business Analysis Governance |
| `NODE_STAKEHOLDER_IDENTIFIER` | phase_1_initiation | 2 | 1 | 1.2 Plan Stakeholder Engagement |
| `NODE_ACTIVE_LISTENER` | phase_1_initiation | 3 | 2 | 2.2 Conduct Elicitation |
| `NODE_ELICITATION_PLANNER` | phase_1_initiation | 3 | 2 | 2.1 Prepare for Elicitation |
| `NODE_MOM_CONFIRMER` | phase_1_initiation | 3 | 2, 3 | 2.3 Confirm Elicitation Results<br/>3.5 Approve Requirements |
| `NODE_AS_IS_MAPPER` | phase_2_modeling | 4 | 4 | 4.1 Analyze Current State |
| `NODE_BPMN_ARCHITECT` | phase_2_modeling | 4 | 5 | 5.1 Specify and Model Requirements |
| `NODE_GAP_ASSESSOR` | phase_2_modeling | 4 | 4 | 4.4 Define Change Strategy |
| `NODE_ERD_STATE_MODELER` | phase_2_modeling | 5 | 5 | 5.1 Specify and Model Requirements |
| `NODE_SEQUENCE_INTERACTION` | phase_2_modeling | 5 | 5 | 5.1 Specify and Model Requirements |
| `NODE_TO_BE_DESIGNER` | phase_2_modeling | 5 | 4 | 4.2 Define Future State |
| `NODE_BDD_ACCEPTANCE_CRITERIA` | phase_2_modeling | 6 | 5 | 5.1 Specify and Model Requirements |
| `NODE_BRD_WRITER` | phase_2_modeling | 6 | 5 | 5.1 Specify and Model Requirements |
| `NODE_REQUIREMENTS_TRACER` | phase_2_modeling | 6 | 3 | 3.1 Trace Requirements<br/>3.2 Maintain Requirements |
| `NODE_SRS_BUILDER` | phase_2_modeling | 6 | 5 | 5.1 Specify and Model Requirements |
| `NODE_INVEST_VERIFIER` | phase_2_modeling | 7 | 3, 5 | 3.3 Prioritize Requirements<br/>5.2 Verify Requirements |
| `NODE_VALUE_VALIDATOR` | phase_2_modeling | 7 | 5 | 5.3 Validate Requirements<br/>5.6 Analyze Potential Value and Recommend Solution |
| `NODE_IMPACT_RISK_ANALYZER` | phase_3_delivery | 8 | 4 | 4.3 Assess Risks |
| `NODE_SOLUTION_PROPOSER` | phase_3_delivery | 8 | 4, 5 | 4.4 Define Change Strategy<br/>5.5 Define Design Options |
| `NODE_CHANGE_REQUEST_MANAGER` | phase_3_delivery | 9 | 3 | 3.4 Assess Requirements Changes |
| `NODE_HANDOFF_PRESENTER` | phase_3_delivery | 9 | 2 | 2.4 Communicate Business Analysis Information |
| `NODE_KPI_METRICS_TRACKER` | phase_3_delivery | 10 | 6 | 6.1 Measure Solution Performance<br/>6.2 Analyze Performance Measures |
| `NODE_SOLUTION_LIMITATION_ASSESSOR` | phase_3_delivery | 10 | 6 | 6.3 Assess Solution Limitations<br/>6.4 Assess Enterprise Limitations<br/>6.5 Recommend Actions to Increase Solution Value |

---

_Run `python3 scripts/coverage_report.py` to regenerate._
