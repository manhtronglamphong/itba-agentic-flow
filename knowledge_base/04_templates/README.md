# 04 — Reusable Templates

Skeleton documents and diagram patterns that nodes fill in for each new request. Using consistent templates keeps deliverables comparable across initiatives.

## Subfolders

| Folder | Format | Used by |
|---|---|---|
| `brd/` | `.md` (Markdown) | `NODE_BRD_WRITER` (Step 6) |
| `srs/` | `.md` (IEEE-830 / ISO 29148) | `NODE_SRS_BUILDER` (Step 6) |
| `bdd/` | `.feature` (Gherkin) | `NODE_BDD_ACCEPTANCE_CRITERIA` (Step 6) |
| `bpmn/` | `.mermaid` or `.bpmn` | `NODE_BPMN_ARCHITECT` (Step 4–5) |
| `erd/` | `.mermaid` | `NODE_ERD_STATE_MODELER` (Step 5) |

## How a node uses a template

1. Node loads the best-matching template from this folder
2. Merges with `context_memory/` upstream data
3. Writes the filled-in deliverable to `workspace/artifacts/`

Templates are **never** edited at runtime — they're copied + filled. If a pattern needs updating, version the template (`brd_v2.md`) and keep the old one for reproducibility.

## Naming convention

- `generic_{deliverable}.md` — default shape for any request
- `{industry}_{deliverable}.md` — domain-specialized (e.g. `fintech_brd.md`)
- `{usecase}_{deliverable}.md` — pattern-specialized (e.g. `marketplace_srs.md`)
