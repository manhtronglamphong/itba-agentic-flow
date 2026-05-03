# 02 — Industry Domains

Vertical-specific knowledge. Each subfolder holds domain vocabulary, common processes, typical pain-points, and reference architectures for that industry.

## Subfolders

| Folder | Scope | Example content |
|---|---|---|
| `fintech/` | Banking, payments, crypto, lending, wealth | KYC flows, chargeback mechanics, stablecoin settlement |
| `ecommerce/` | B2C/B2B retail, marketplaces, fulfillment | Cart abandonment, SKU pricing rules, returns workflow |
| `healthcare/` | Clinical systems, insurance, pharma | HL7/FHIR basics, claims adjudication, patient consent |
| `logistics/` | Supply chain, warehousing, last-mile | 3PL handoffs, tracking events, dispatch optimization |

## When nodes read this folder

- `NODE_BACCM_ANALYZER` → to understand the business context of the incoming request
- `NODE_AS_IS_MAPPER` / `NODE_TO_BE_DESIGNER` → to benchmark against industry-standard processes
- `NODE_IMPACT_RISK_ANALYZER` → to surface domain-specific risks (e.g. PCI scope for fintech)

## Adding a new vertical

1. Create `02_domains/{vertical}/` with a README listing its files.
2. Add `{vertical}_overview.md` (2–3 pages: glossary, core processes, common KPIs).
3. If regulated, cross-link to the relevant file under `03_compliance/`.
4. Update `schema/knowledge_mapping.json` if any node should read it by default.
