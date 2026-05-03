# 01 — BABOK v3 Framework

Reference material for the **Business Analysis Body of Knowledge v3** — the foundation every node in `/registry/` is built on.

## Files

| File | Purpose | Primary consumers |
|---|---|---|
| `babok_techniques.md` | 50 BABOK techniques, each mapped to the node that uses it | `NODE_BACCM_ANALYZER`, `NODE_ROOT_CAUSE_ANALYZER`, `NODE_RACI_POWER_GRID_MAPPER` |
| `babok_glossary.json` | Structured terms (Stakeholder, Requirement, Business Need…) — JSON for lookups | All nodes |
| `knowledge_areas.md` | 6 BABOK Knowledge Areas (Elicitation, RLCM, Strategy Analysis, RADD, Solution Evaluation, BA Planning) | Phase-1 + Phase-2 nodes |

## Intended use

When a node needs to justify its methodology (e.g. "which technique best fits this type of problem?"), it should consult `babok_techniques.md` rather than improvising. Keep this folder as the **single source of truth** for BABOK vocabulary across the system.

## Adding content

- Do not paraphrase — use BABOK v3 wording where possible.
- Link each technique to the node that operationalizes it.
- When techniques are added to BABOK v4, create a new file (`babok_v4_deltas.md`) rather than overwriting.
