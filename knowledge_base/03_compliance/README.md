# 03 — Regulations & Compliance

Legal and compliance reference. The source of truth for "can we do X?" and "what's required to ship?".

## Subfolders

| Folder | Scope |
|---|---|
| `vietnam/` | Vietnamese decrees, circulars, and national standards (e.g. Decree 52/2024 on eKYC, Decree 13/2023 on personal data) |
| `global/` | Cross-border standards (GDPR, PCI-DSS, SOC2, ISO 27001, ISO 9001) |
| `industry_specific/` | HIPAA (healthcare), PSD2/MiCA (fintech EU), Basel III (banking) |

## Primary consumers

- `NODE_IMPACT_RISK_ANALYZER` — maps proposed solutions to compliance obligations
- `NODE_SOLUTION_PROPOSER` — filters solution options by regulatory feasibility
- `NODE_BRD_WRITER` / `NODE_SRS_BUILDER` — adds compliance-derived non-functional requirements

## File template

Each file should include:
1. **Scope** — what the regulation covers
2. **Applicability** — who/what is in scope
3. **Key requirements** — bullet list of obligations
4. **Non-compliance risk** — penalties, business impact
5. **Source** — official URL + version/date

## Warning

- Do **not** store interpretations as facts — always cite the source.
- Regulations change — include a `last_verified: YYYY-MM-DD` field in each file.
- When a regulation supersedes another, mark the old file with `DEPRECATED_` prefix rather than deleting.
