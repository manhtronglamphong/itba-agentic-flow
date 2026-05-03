"""
One-shot helper: inject YAML front-matter (node_id, phase, step, babok_kas,
babok_tasks, babok_techniques) into every existing node .md file.

Idempotent: if a file already has a front-matter block, it is updated in place
without touching the body content.

Source of truth for the mapping is `NODE_METADATA` below — derived from the
BABOK v3 audit (see knowledge_base/01_babok/babok_techniques.md).
"""

from __future__ import annotations

import re
from pathlib import Path
from typing import Any

PROJECT_ROOT = Path(__file__).resolve().parent.parent
REGISTRY = PROJECT_ROOT / "registry"

# node_id -> {phase, step, babok_kas, babok_tasks, babok_techniques}
NODE_METADATA: dict[str, dict[str, Any]] = {
    # -------- Phase 0: Planning --------
    "NODE_BA_APPROACH_PLANNER": {
        "phase": "phase_0_planning", "step": 0,
        "babok_kas": ["1"],
        "babok_tasks": ["1.1 Plan Business Analysis Approach"],
        "babok_techniques": ["10.16 Decision Analysis", "10.19 Estimation", "10.33 Prioritization"],
    },

    # -------- Phase 1: Initiation --------
    "NODE_BACCM_ANALYZER": {
        "phase": "phase_1_initiation", "step": 1,
        "babok_kas": ["4"],
        "babok_tasks": ["4.1 Analyze Current State"],
        "babok_techniques": ["10.8 Business Model Canvas", "10.46 SWOT Analysis"],
    },
    "NODE_ROOT_CAUSE_ANALYZER": {
        "phase": "phase_1_initiation", "step": 1,
        "babok_kas": ["4"],
        "babok_tasks": ["4.1 Analyze Current State"],
        "babok_techniques": ["10.40 Root Cause Analysis"],
    },
    "NODE_STAKEHOLDER_IDENTIFIER": {
        "phase": "phase_1_initiation", "step": 2,
        "babok_kas": ["1"],
        "babok_tasks": ["1.2 Plan Stakeholder Engagement"],
        "babok_techniques": ["10.43 Stakeholder List, Map, or Personas", "10.32 Organizational Modelling"],
    },
    "NODE_RACI_POWER_GRID_MAPPER": {
        "phase": "phase_1_initiation", "step": 2,
        "babok_kas": ["1"],
        "babok_tasks": ["1.2 Plan Stakeholder Engagement", "1.3 Plan Business Analysis Governance"],
        "babok_techniques": ["10.39 Roles and Permissions Matrix"],
    },
    "NODE_ELICITATION_PLANNER": {
        "phase": "phase_1_initiation", "step": 3,
        "babok_kas": ["2"],
        "babok_tasks": ["2.1 Prepare for Elicitation"],
        "babok_techniques": ["10.5 Brainstorming", "10.10 Collaborative Games",
                             "10.21 Focus Groups", "10.45 Survey or Questionnaire", "10.50 Workshops"],
    },
    "NODE_ACTIVE_LISTENER": {
        "phase": "phase_1_initiation", "step": 3,
        "babok_kas": ["2"],
        "babok_tasks": ["2.2 Conduct Elicitation"],
        "babok_techniques": ["10.25 Interviews", "10.31 Observation"],
    },
    "NODE_MOM_CONFIRMER": {
        "phase": "phase_1_initiation", "step": 3,
        "babok_kas": ["2", "3"],
        "babok_tasks": ["2.3 Confirm Elicitation Results", "3.5 Approve Requirements"],
        "babok_techniques": ["10.37 Reviews"],
    },

    # -------- Phase 2: Modeling --------
    "NODE_AS_IS_MAPPER": {
        "phase": "phase_2_modeling", "step": 4,
        "babok_kas": ["4"],
        "babok_tasks": ["4.1 Analyze Current State"],
        "babok_techniques": ["10.34 Process Analysis", "10.18 Document Analysis", "10.4 Benchmarking & Market Analysis"],
    },
    "NODE_TO_BE_DESIGNER": {
        "phase": "phase_2_modeling", "step": 5,
        "babok_kas": ["4"],
        "babok_tasks": ["4.2 Define Future State"],
        "babok_techniques": ["10.36 Prototyping"],
    },
    "NODE_GAP_ASSESSOR": {
        "phase": "phase_2_modeling", "step": 4,
        "babok_kas": ["4"],
        "babok_tasks": ["4.4 Define Change Strategy"],
        "babok_techniques": ["10.6 Business Capability Analysis", "10.41 Scope Modelling"],
    },
    "NODE_BPMN_ARCHITECT": {
        "phase": "phase_2_modeling", "step": 4,
        "babok_kas": ["5"],
        "babok_tasks": ["5.1 Specify and Model Requirements"],
        "babok_techniques": ["10.35 Process Modelling", "10.13 Data Flow Diagrams", "10.17 Decision Modelling"],
    },
    "NODE_SEQUENCE_INTERACTION": {
        "phase": "phase_2_modeling", "step": 5,
        "babok_kas": ["5"],
        "babok_tasks": ["5.1 Specify and Model Requirements"],
        "babok_techniques": ["10.42 Sequence Diagrams", "10.24 Interface Analysis"],
    },
    "NODE_ERD_STATE_MODELER": {
        "phase": "phase_2_modeling", "step": 5,
        "babok_kas": ["5"],
        "babok_tasks": ["5.1 Specify and Model Requirements"],
        "babok_techniques": ["10.15 Data Modelling", "10.11 Concept Modelling", "10.44 State Modelling"],
    },
    "NODE_BRD_WRITER": {
        "phase": "phase_2_modeling", "step": 6,
        "babok_kas": ["5"],
        "babok_tasks": ["5.1 Specify and Model Requirements"],
        "babok_techniques": ["10.22 Functional Decomposition"],
    },
    "NODE_SRS_BUILDER": {
        "phase": "phase_2_modeling", "step": 6,
        "babok_kas": ["5"],
        "babok_tasks": ["5.1 Specify and Model Requirements"],
        "babok_techniques": ["10.22 Functional Decomposition", "10.30 Non-Functional Requirements Analysis",
                             "10.9 Business Rules Analysis", "10.12 Data Dictionary"],
    },
    "NODE_BDD_ACCEPTANCE_CRITERIA": {
        "phase": "phase_2_modeling", "step": 6,
        "babok_kas": ["5"],
        "babok_tasks": ["5.1 Specify and Model Requirements"],
        "babok_techniques": ["10.1 Acceptance and Evaluation Criteria", "10.47 Use Cases and Scenarios"],
    },
    "NODE_REQUIREMENTS_TRACER": {
        "phase": "phase_2_modeling", "step": 6,
        "babok_kas": ["3"],
        "babok_tasks": ["3.1 Trace Requirements", "3.2 Maintain Requirements"],
        "babok_techniques": ["10.2 Backlog Management", "10.53 Requirements Traceability Matrix (RTM)"],
    },
    "NODE_INVEST_VERIFIER": {
        "phase": "phase_2_modeling", "step": 7,
        "babok_kas": ["3", "5"],
        "babok_tasks": ["3.3 Prioritize Requirements", "5.2 Verify Requirements"],
        "babok_techniques": ["10.33 Prioritization", "10.48 User Stories"],
    },
    "NODE_VALUE_VALIDATOR": {
        "phase": "phase_2_modeling", "step": 7,
        "babok_kas": ["5"],
        "babok_tasks": ["5.3 Validate Requirements", "5.6 Analyze Potential Value and Recommend Solution"],
        "babok_techniques": ["10.7 Business Cases", "10.20 Financial Analysis"],
    },

    # -------- Phase 3: Delivery --------
    "NODE_SOLUTION_PROPOSER": {
        "phase": "phase_3_delivery", "step": 8,
        "babok_kas": ["4", "5"],
        "babok_tasks": ["4.4 Define Change Strategy", "5.5 Define Design Options"],
        "babok_techniques": ["10.16 Decision Analysis", "10.49 Vendor Assessment"],
    },
    "NODE_IMPACT_RISK_ANALYZER": {
        "phase": "phase_3_delivery", "step": 8,
        "babok_kas": ["4"],
        "babok_tasks": ["4.3 Assess Risks"],
        "babok_techniques": ["10.38 Risk Analysis and Management", "10.19 Estimation"],
    },
    "NODE_HANDOFF_PRESENTER": {
        "phase": "phase_3_delivery", "step": 9,
        "babok_kas": ["2"],
        "babok_tasks": ["2.4 Communicate Business Analysis Information"],
        "babok_techniques": ["10.2 Backlog Management"],
    },
    "NODE_CHANGE_REQUEST_MANAGER": {
        "phase": "phase_3_delivery", "step": 9,
        "babok_kas": ["3"],
        "babok_tasks": ["3.4 Assess Requirements Changes"],
        "babok_techniques": ["10.26 Item Tracking"],
    },
    "NODE_KPI_METRICS_TRACKER": {
        "phase": "phase_3_delivery", "step": 10,
        "babok_kas": ["6"],
        "babok_tasks": ["6.1 Measure Solution Performance", "6.2 Analyze Performance Measures"],
        "babok_techniques": ["10.28 Metrics and KPIs", "10.3 Balanced Scorecard", "10.27 Lessons Learned"],
    },
    "NODE_SOLUTION_LIMITATION_ASSESSOR": {
        "phase": "phase_3_delivery", "step": 10,
        "babok_kas": ["6"],
        "babok_tasks": ["6.3 Assess Solution Limitations", "6.4 Assess Enterprise Limitations",
                        "6.5 Recommend Actions to Increase Solution Value"],
        "babok_techniques": ["10.38 Risk Analysis and Management", "10.27 Lessons Learned",
                             "10.6 Business Capability Analysis"],
    },
}

FRONTMATTER_RE = re.compile(r"^---\n.*?\n---\n", re.DOTALL)


def yaml_list(items: list[str]) -> str:
    # Minimal YAML flow-style list; safe for our static strings.
    return "[" + ", ".join(f'"{s}"' for s in items) + "]"


def render_frontmatter(node_id: str, meta: dict[str, Any]) -> str:
    return (
        "---\n"
        f"node_id: {node_id}\n"
        f"phase: {meta['phase']}\n"
        f"step: {meta['step']}\n"
        f"babok_kas: {yaml_list(meta['babok_kas'])}\n"
        f"babok_tasks: {yaml_list(meta['babok_tasks'])}\n"
        f"babok_techniques: {yaml_list(meta['babok_techniques'])}\n"
        "---\n"
    )


def process_file(path: Path) -> tuple[str, str]:
    node_id = path.stem  # filename without .md
    if node_id not in NODE_METADATA:
        return node_id, "SKIP (not in NODE_METADATA)"

    meta = NODE_METADATA[node_id]
    expected_phase = meta["phase"]
    if path.parent.name != expected_phase:
        return node_id, f"WARN (file is in {path.parent.name}, metadata says {expected_phase})"

    text = path.read_text(encoding="utf-8")
    new_frontmatter = render_frontmatter(node_id, meta)

    if FRONTMATTER_RE.match(text):
        updated = FRONTMATTER_RE.sub(new_frontmatter, text, count=1)
        status = "UPDATED"
    else:
        updated = new_frontmatter + "\n" + text
        status = "INSERTED"

    if updated != text:
        path.write_text(updated, encoding="utf-8")
    else:
        status = "UNCHANGED"
    return node_id, status


def main() -> None:
    print(f"Scanning {REGISTRY} ...")
    md_files = sorted(REGISTRY.rglob("NODE_*.md"))
    results: list[tuple[str, str]] = []
    for p in md_files:
        results.append(process_file(p))

    width = max(len(n) for n, _ in results)
    for node_id, status in results:
        print(f"  {node_id.ljust(width)}  {status}")

    print(f"\nTotal: {len(results)} node files processed.")


if __name__ == "__main__":
    main()
