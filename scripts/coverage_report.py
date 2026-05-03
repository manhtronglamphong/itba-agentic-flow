"""
BABOK v3 coverage report generator.

Reads YAML front-matter from every `registry/**/NODE_*.md`, joins it with the
canonical list of 30 BABOK v3 tasks, and writes
`knowledge_base/01_babok/coverage_report.md` — a human-readable matrix of
which tasks are covered by which node(s).

No third-party dependencies: we only consume the subset of YAML that
`add_babok_frontmatter.py` writes (flow-style lists and scalar strings).
"""

from __future__ import annotations

import re
from collections import defaultdict
from datetime import date
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
REGISTRY = PROJECT_ROOT / "registry"
OUT_PATH = PROJECT_ROOT / "knowledge_base" / "01_babok" / "coverage_report.md"

# Canonical 30 BABOK v3 tasks (6 KAs).
BABOK_TASKS: dict[str, list[tuple[str, str]]] = {
    "KA 1 — Business Analysis Planning and Monitoring": [
        ("1.1", "Plan Business Analysis Approach"),
        ("1.2", "Plan Stakeholder Engagement"),
        ("1.3", "Plan Business Analysis Governance"),
        ("1.4", "Plan Business Analysis Information Management"),
        ("1.5", "Identify Business Analysis Performance Improvements"),
    ],
    "KA 2 — Elicitation and Collaboration": [
        ("2.1", "Prepare for Elicitation"),
        ("2.2", "Conduct Elicitation"),
        ("2.3", "Confirm Elicitation Results"),
        ("2.4", "Communicate Business Analysis Information"),
        ("2.5", "Manage Stakeholder Collaboration"),
    ],
    "KA 3 — Requirements Life Cycle Management": [
        ("3.1", "Trace Requirements"),
        ("3.2", "Maintain Requirements"),
        ("3.3", "Prioritize Requirements"),
        ("3.4", "Assess Requirements Changes"),
        ("3.5", "Approve Requirements"),
    ],
    "KA 4 — Strategy Analysis": [
        ("4.1", "Analyze Current State"),
        ("4.2", "Define Future State"),
        ("4.3", "Assess Risks"),
        ("4.4", "Define Change Strategy"),
    ],
    "KA 5 — Requirements Analysis and Design Definition": [
        ("5.1", "Specify and Model Requirements"),
        ("5.2", "Verify Requirements"),
        ("5.3", "Validate Requirements"),
        ("5.4", "Define Requirements Architecture"),
        ("5.5", "Define Design Options"),
        ("5.6", "Analyze Potential Value and Recommend Solution"),
    ],
    "KA 6 — Solution Evaluation": [
        ("6.1", "Measure Solution Performance"),
        ("6.2", "Analyze Performance Measures"),
        ("6.3", "Assess Solution Limitations"),
        ("6.4", "Assess Enterprise Limitations"),
        ("6.5", "Recommend Actions to Increase Solution Value"),
    ],
}

FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---\n", re.DOTALL)
LIST_RE = re.compile(r"^(\w+):\s*\[(.*)\]\s*$")
SCALAR_RE = re.compile(r"^(\w+):\s*(.+?)\s*$")


def parse_frontmatter(text: str) -> dict[str, object]:
    """Minimal YAML parser for the flow-style front-matter we emit."""
    m = FRONTMATTER_RE.match(text)
    if not m:
        return {}
    data: dict[str, object] = {}
    for line in m.group(1).splitlines():
        line = line.rstrip()
        if not line or line.startswith("#"):
            continue
        lm = LIST_RE.match(line)
        if lm:
            key, body = lm.group(1), lm.group(2).strip()
            if not body:
                data[key] = []
            else:
                data[key] = [s.strip().strip('"').strip("'") for s in body.split(",")]
            continue
        sm = SCALAR_RE.match(line)
        if sm:
            key, val = sm.group(1), sm.group(2)
            val = val.strip().strip('"').strip("'")
            try:
                data[key] = int(val)
            except ValueError:
                data[key] = val
    return data


def collect_nodes() -> list[dict[str, object]]:
    nodes: list[dict[str, object]] = []
    for p in sorted(REGISTRY.rglob("NODE_*.md")):
        fm = parse_frontmatter(p.read_text(encoding="utf-8"))
        if not fm:
            continue
        fm["_path"] = p.relative_to(PROJECT_ROOT).as_posix()
        nodes.append(fm)
    return nodes


def build_coverage(nodes: list[dict[str, object]]) -> dict[str, list[str]]:
    """Map 'X.Y' task_id -> list of node_ids covering it."""
    cov: dict[str, list[str]] = defaultdict(list)
    for n in nodes:
        node_id = str(n.get("node_id", ""))
        for task_label in n.get("babok_tasks", []) or []:
            task_id = str(task_label).split(" ", 1)[0]
            if node_id and node_id not in cov[task_id]:
                cov[task_id].append(node_id)
    return cov


def render(nodes: list[dict[str, object]], cov: dict[str, list[str]]) -> str:
    total_tasks = sum(len(v) for v in BABOK_TASKS.values())
    covered = sum(1 for ka in BABOK_TASKS.values() for tid, _ in ka if cov.get(tid))
    pct = covered * 100 // total_tasks

    lines: list[str] = []
    lines.append("# BABOK v3 Coverage Report")
    lines.append("")
    lines.append(f"_Generated from `registry/**/NODE_*.md` front-matter on {date.today().isoformat()}._")
    lines.append("")
    lines.append(f"**Overall coverage:** {covered} / {total_tasks} tasks ({pct}%)  ·  **Nodes scanned:** {len(nodes)}")
    lines.append("")

    # Per-KA table
    for ka_title, tasks in BABOK_TASKS.items():
        ka_covered = sum(1 for tid, _ in tasks if cov.get(tid))
        lines.append(f"## {ka_title}  —  {ka_covered} / {len(tasks)} tasks covered")
        lines.append("")
        lines.append("| Task | Name | Covered by | Status |")
        lines.append("|---|---|---|---|")
        for tid, name in tasks:
            node_ids = cov.get(tid, [])
            if node_ids:
                nodes_cell = ", ".join(f"`{n}`" for n in node_ids)
                status = "✅"
            else:
                nodes_cell = "—"
                status = "❌ MISSING"
            lines.append(f"| **{tid}** | {name} | {nodes_cell} | {status} |")
        lines.append("")

    # Reverse index — node → tasks
    lines.append("## Reverse Index — Node → BABOK Tasks")
    lines.append("")
    lines.append("| Node | Phase | Step | KAs | Tasks |")
    lines.append("|---|---|---|---|---|")
    for n in sorted(nodes, key=lambda x: (int(x.get("step", 99)), str(x.get("node_id")))):
        nid = n.get("node_id", "—")
        phase = n.get("phase", "—")
        step = n.get("step", "—")
        kas = ", ".join(str(k) for k in (n.get("babok_kas") or []))
        tasks = "<br/>".join(str(t) for t in (n.get("babok_tasks") or []))
        lines.append(f"| `{nid}` | {phase} | {step} | {kas} | {tasks} |")
    lines.append("")

    lines.append("---")
    lines.append("")
    lines.append("_Run `python3 scripts/coverage_report.py` to regenerate._")
    return "\n".join(lines) + "\n"


def main() -> None:
    nodes = collect_nodes()
    cov = build_coverage(nodes)
    output = render(nodes, cov)
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(output, encoding="utf-8")
    total_tasks = sum(len(v) for v in BABOK_TASKS.values())
    covered = sum(1 for ka in BABOK_TASKS.values() for tid, _ in ka if cov.get(tid))
    print(f"Wrote {OUT_PATH.relative_to(PROJECT_ROOT)}")
    print(f"Coverage: {covered}/{total_tasks} tasks ({covered * 100 // total_tasks}%) across {len(nodes)} nodes")


if __name__ == "__main__":
    main()
