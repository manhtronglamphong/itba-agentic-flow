"""
One-time helper: inject a 'Context Injection' section into each registry node.

Each node needs to know:
    1. Which files in workspace/context_memory/ it must read before processing
    2. Which file it writes to after processing
    3. What step it belongs to
    4. What gate it contributes to

Run:  python -m core.inject_context
Idempotent: skips any file that already contains the marker.
"""

from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
REGISTRY = PROJECT / "registry"
MARKER = "## 🔗 Context Injection (Modular Engine)"

# Maps each node -> (step, phase_dir, list of upstream context files, output filename)
NODE_CONTEXT = {
    # ----- Phase 1: Initiation -----
    "NODE_BACCM_ANALYZER":          ("step_1", "phase_1_initiation", [], "NODE_BACCM_ANALYZER.json"),
    "NODE_ROOT_CAUSE_ANALYZER":     ("step_1", "phase_1_initiation",
                                     ["NODE_BACCM_ANALYZER.json"],
                                     "NODE_ROOT_CAUSE_ANALYZER.json"),
    "NODE_STAKEHOLDER_IDENTIFIER":  ("step_2", "phase_1_initiation",
                                     ["NODE_BACCM_ANALYZER.json", "NODE_ROOT_CAUSE_ANALYZER.json"],
                                     "NODE_STAKEHOLDER_IDENTIFIER.json"),
    "NODE_RACI_POWER_GRID_MAPPER":  ("step_2", "phase_1_initiation",
                                     ["NODE_STAKEHOLDER_IDENTIFIER.json"],
                                     "NODE_RACI_POWER_GRID_MAPPER.json"),
    "NODE_ELICITATION_PLANNER":     ("step_3", "phase_1_initiation",
                                     ["NODE_STAKEHOLDER_IDENTIFIER.json",
                                      "NODE_RACI_POWER_GRID_MAPPER.json",
                                      "NODE_ROOT_CAUSE_ANALYZER.json"],
                                     "NODE_ELICITATION_PLANNER.json"),
    "NODE_ACTIVE_LISTENER":         ("step_3", "phase_1_initiation",
                                     ["NODE_ELICITATION_PLANNER.json"],
                                     "NODE_ACTIVE_LISTENER.json"),
    "NODE_MOM_CONFIRMER":           ("step_3", "phase_1_initiation",
                                     ["NODE_ACTIVE_LISTENER.json",
                                      "NODE_BACCM_ANALYZER.json",
                                      "NODE_RACI_POWER_GRID_MAPPER.json"],
                                     "NODE_MOM_CONFIRMER.json"),

    # ----- Phase 2: Modeling -----
    "NODE_AS_IS_MAPPER":            ("step_4", "phase_2_modeling",
                                     ["NODE_MOM_CONFIRMER.json", "NODE_ACTIVE_LISTENER.json"],
                                     "NODE_AS_IS_MAPPER.json"),
    "NODE_TO_BE_DESIGNER":          ("step_4", "phase_2_modeling",
                                     ["NODE_AS_IS_MAPPER.json", "NODE_MOM_CONFIRMER.json"],
                                     "NODE_TO_BE_DESIGNER.json"),
    "NODE_GAP_ASSESSOR":            ("step_4", "phase_2_modeling",
                                     ["NODE_AS_IS_MAPPER.json",
                                      "NODE_TO_BE_DESIGNER.json",
                                      "NODE_MOM_CONFIRMER.json"],
                                     "NODE_GAP_ASSESSOR.json"),
    "NODE_BPMN_ARCHITECT":          ("step_5", "phase_2_modeling",
                                     ["NODE_TO_BE_DESIGNER.json",
                                      "NODE_MOM_CONFIRMER.json",
                                      "NODE_GAP_ASSESSOR.json"],
                                     "NODE_BPMN_ARCHITECT.json"),
    "NODE_SEQUENCE_INTERACTION":    ("step_5", "phase_2_modeling",
                                     ["NODE_BPMN_ARCHITECT.json", "NODE_GAP_ASSESSOR.json"],
                                     "NODE_SEQUENCE_INTERACTION.json"),
    "NODE_ERD_STATE_MODELER":       ("step_5", "phase_2_modeling",
                                     ["NODE_MOM_CONFIRMER.json",
                                      "NODE_BPMN_ARCHITECT.json",
                                      "NODE_GAP_ASSESSOR.json"],
                                     "NODE_ERD_STATE_MODELER.json"),
    "NODE_BRD_WRITER":              ("step_6", "phase_2_modeling",
                                     ["NODE_MOM_CONFIRMER.json",
                                      "NODE_GAP_ASSESSOR.json",
                                      "NODE_AS_IS_MAPPER.json",
                                      "NODE_TO_BE_DESIGNER.json"],
                                     "NODE_BRD_WRITER.json"),
    "NODE_SRS_BUILDER":             ("step_6", "phase_2_modeling",
                                     ["NODE_BPMN_ARCHITECT.json",
                                      "NODE_ERD_STATE_MODELER.json",
                                      "NODE_SEQUENCE_INTERACTION.json",
                                      "NODE_MOM_CONFIRMER.json"],
                                     "NODE_SRS_BUILDER.json"),
    "NODE_BDD_ACCEPTANCE_CRITERIA": ("step_6", "phase_2_modeling",
                                     ["NODE_SRS_BUILDER.json",
                                      "NODE_MOM_CONFIRMER.json",
                                      "NODE_BPMN_ARCHITECT.json"],
                                     "NODE_BDD_ACCEPTANCE_CRITERIA.json"),
    "NODE_INVEST_VERIFIER":         ("step_7", "phase_2_modeling",
                                     ["NODE_SRS_BUILDER.json",
                                      "NODE_BDD_ACCEPTANCE_CRITERIA.json",
                                      "NODE_GAP_ASSESSOR.json"],
                                     "NODE_INVEST_VERIFIER.json"),
    "NODE_VALUE_VALIDATOR":         ("step_7", "phase_2_modeling",
                                     ["NODE_MOM_CONFIRMER.json",
                                      "NODE_INVEST_VERIFIER.json",
                                      "NODE_BRD_WRITER.json",
                                      "NODE_SRS_BUILDER.json",
                                      "NODE_BDD_ACCEPTANCE_CRITERIA.json"],
                                     "NODE_VALUE_VALIDATOR.json"),

    # ----- Phase 3: Delivery -----
    "NODE_SOLUTION_PROPOSER":       ("step_8", "phase_3_delivery",
                                     ["NODE_GAP_ASSESSOR.json",
                                      "NODE_MOM_CONFIRMER.json",
                                      "NODE_VALUE_VALIDATOR.json"],
                                     "NODE_SOLUTION_PROPOSER.json"),
    "NODE_IMPACT_RISK_ANALYZER":    ("step_8", "phase_3_delivery",
                                     ["NODE_SOLUTION_PROPOSER.json",
                                      "NODE_GAP_ASSESSOR.json",
                                      "NODE_MOM_CONFIRMER.json"],
                                     "NODE_IMPACT_RISK_ANALYZER.json"),
    "NODE_HANDOFF_PRESENTER":       ("step_9", "phase_3_delivery",
                                     ["NODE_SRS_BUILDER.json",
                                      "NODE_BDD_ACCEPTANCE_CRITERIA.json",
                                      "NODE_SOLUTION_PROPOSER.json",
                                      "NODE_IMPACT_RISK_ANALYZER.json"],
                                     "NODE_HANDOFF_PRESENTER.json"),
    "NODE_CHANGE_REQUEST_MANAGER":  ("step_9", "phase_3_delivery",
                                     ["NODE_MOM_CONFIRMER.json",
                                      "../pending_change_request.json",
                                      "../../workspace/state.json"],
                                     "NODE_CHANGE_REQUEST_MANAGER.json"),
    "NODE_KPI_METRICS_TRACKER":     ("step_10", "phase_3_delivery",
                                     ["NODE_MOM_CONFIRMER.json",
                                      "NODE_VALUE_VALIDATOR.json"],
                                     "NODE_KPI_METRICS_TRACKER.json"),
}


def build_section(node_id: str, step: str, inputs: list[str], output: str) -> str:
    if inputs:
        bullets = "\n".join(f"- `workspace/context_memory/{f}`" for f in inputs)
        read_clause = f"**MUST READ** these upstream outputs before processing:\n{bullets}"
    else:
        read_clause = ("**No upstream context required.** This is an entry node; "
                       "read the raw request from `workspace/state.json → request`.")

    write_clause = f"**MUST WRITE** output to `workspace/context_memory/{output}` "\
                   f"(validated against `schema/node_contracts.json → {node_id}`)."

    return (
        f"\n{MARKER}\n\n"
        f"**Step:** `{step}` | **Flow definition:** `schema/flow_definition.json`\n\n"
        f"{read_clause}\n\n"
        f"{write_clause}\n\n"
        f"**On gate failure:** log to `workspace/feedback_loop/{node_id}__contradictions.json` "
        f"and halt for sponsor review.\n\n"
        f"**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, "
        f"the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` "
        f"(see `CHANGE_REQUEST_HANDLING_GUIDE.md`).\n\n"
        f"---\n"
    )


def inject_into_file(path: Path, node_id: str) -> str:
    content = path.read_text(encoding="utf-8")
    if MARKER in content:
        return "skip"

    step, _phase_dir, inputs, output = NODE_CONTEXT[node_id]
    section = build_section(node_id, step, inputs, output)

    lines = content.splitlines(keepends=True)
    # Insert right after the first top-level heading line (starts with "# ")
    insert_idx = 0
    for i, line in enumerate(lines):
        if line.startswith("# "):
            insert_idx = i + 1
            break

    lines.insert(insert_idx, section)
    path.write_text("".join(lines), encoding="utf-8")
    return "injected"


def main() -> None:
    results = {}
    for node_id, (_step, phase_dir, _in, _out) in NODE_CONTEXT.items():
        node_path = REGISTRY / phase_dir / f"{node_id}.md"
        if not node_path.exists():
            results[node_id] = f"missing: {node_path}"
            continue
        results[node_id] = inject_into_file(node_path, node_id)

    for node_id, status in results.items():
        print(f"{status:10s} {node_id}")


if __name__ == "__main__":
    main()
