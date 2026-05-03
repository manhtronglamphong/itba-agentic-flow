# 📚 Knowledge Base — Master Index

**Purpose**: Provide *stable, long-lived reference materials* that any node in `/registry/` can read during execution. This is **read-only domain knowledge** — not runtime state (which lives in `/workspace/`) and not skill logic (which lives in `/registry/`).

---

## 1. Folder Map

```
knowledge_base/
├── INDEX.md                       ← THIS FILE (master guide)
│
├── 00_governance/                 ⚠️ MANDATORY cross-cutting policies (auto-loaded globally)
│   └── EVIDENCE_GROUNDING_POLICY.md  → No-speculation rule; citation tiers; red-flag self-check
│
├── 01_babok/                      BABOK v3 framework reference
│   ├── babok_techniques.md        → 50 techniques ↔ which node uses each
│   ├── babok_glossary.json        → Structured terms for node lookup
│   └── knowledge_areas.md         → 6 Knowledge Areas overview
│
├── 02_domains/                    Industry-specific know-how
│   ├── fintech/                   Banking, crypto, payments
│   ├── ecommerce/                 Retail, marketplaces, fulfillment
│   ├── healthcare/                Clinical, insurance
│   └── logistics/                 Supply chain, last-mile
│
├── 03_compliance/                 Laws, regulations, standards
│   ├── vietnam/                   Decree 52/2024, Law on e-Transactions...
│   ├── global/                    GDPR, PCI-DSS, SOC2, ISO 27001
│   └── industry_specific/         HIPAA, PSD2, MiCA, Basel III
│
├── 04_templates/                  Reusable deliverable templates
│   ├── brd/                       BRD skeletons
│   ├── srs/                       IEEE-830 / ISO/IEC/IEEE 29148 templates
│   ├── bdd/                       Gherkin feature patterns
│   ├── bpmn/                      BPMN 2.0 reusable diagrams
│   └── erd/                       Common data-model patterns
│
├── 05_integrations/               Third-party API/system references
│   ├── payment_gateways/          Stripe, Coinbase, VNPay, MoMo
│   ├── crm/                       Salesforce, HubSpot
│   └── messaging/                 Slack, Teams, Email providers
│
└── 06_case_studies/               Past implementations for reference
```

---

## 2. How Nodes Access Knowledge Base

### Option A — MCP Filesystem (ad-hoc reads)
The `knowledge_base/` path is whitelisted in `core/mcp_config.json → filesystem.allowed_paths`. A node prompt can instruct the agent:

> "Before drafting the BRD, search `knowledge_base/04_templates/brd/` for relevant templates."

The agent calls `mcp__filesystem__read_file("knowledge_base/04_templates/brd/generic.md")`.

### Option B — Declarative Context Injection (recommended for stable deps)
Each node declares its KB needs in `schema/knowledge_mapping.json`. The orchestrator pre-loads those files and injects them alongside upstream `context_memory/` JSONs.

Example (`schema/knowledge_mapping.json`):
```json
{
  "NODE_BRD_WRITER": [
    "knowledge_base/04_templates/brd/",
    "knowledge_base/01_babok/knowledge_areas.md"
  ]
}
```

At runtime, `_gather_context(NODE_BRD_WRITER)` merges these into the prompt context.

### Option C — Agent free-search (exploratory)
For open-ended research tasks (e.g. `NODE_BACCM_ANALYZER` exploring a new domain), the node prompt can say:

> "Explore `knowledge_base/02_domains/` and select the closest-matching vertical."

The node itself decides which files to read.

---

## 3. File Naming Conventions

| Convention | Example | Notes |
|---|---|---|
| `{topic}.md` | `pci_dss_overview.md` | Human-readable reference |
| `{topic}.json` | `babok_glossary.json` | Structured — prefer this for lookup by nodes |
| `{domain}_{usecase}.md` | `fintech_kyc_flow.md` | Domain-prefixed for easy filtering |
| `{vendor}_{api}.md` | `stripe_payment_intent.md` | For 3rd-party integrations |

**Rules:**
- **Lowercase, snake_case** for all filenames.
- **Prefix numbered folders** (01_babok, 02_domains…) preserve intuitive ordering.
- **Never put runtime data here** — that belongs in `workspace/`.
- **Never put prompts here** — those belong in `registry/`.
- **Version-control this folder** — KB is part of the project's intellectual capital.

---

## 4. What Belongs Where

| Content type | Lives in | Example |
|---|---|---|
| Cross-cutting governance policy | `00_governance/` | Evidence grounding rule, citation format |
| BABOK technique definition | `01_babok/` | "How to run 5 Whys" |
| Industry vocabulary | `02_domains/` | "What is chargeback in e-commerce" |
| Legal/regulatory requirements | `03_compliance/` | "Vietnam decree 52/2024 eKYC rules" |
| Reusable document skeletons | `04_templates/` | BRD, SRS, BDD templates |
| API specs, integration guides | `05_integrations/` | Stripe Payment Intent flow |
| Past project retrospectives | `06_case_studies/` | Crypto payment rollout 2026 |

---

## 5. Adding New Knowledge

1. **Pick the right folder** (use the table above).
2. **Create the file** following the naming convention.
3. **If any node should consume it automatically**, add a mapping in `schema/knowledge_mapping.json`.
4. **Cross-link** from related files (e.g. `fintech_crypto.md` can link to `compliance/vietnam/decree_52_2024.md`).
5. **Update the relevant folder `README.md`** so the table-of-contents stays fresh.

---

## 6. What KB is NOT

- ❌ **Runtime state** → use `workspace/context_memory/`
- ❌ **Node prompts** → use `registry/`
- ❌ **Output contracts** → use `schema/node_contracts.json`
- ❌ **Ephemeral notes** → use `workspace/` or `archive/`
- ❌ **Credentials / secrets** → never in this repo; use env vars

---

**Owner**: ITBA Digital Twin · **Last reviewed**: 2026-04-23
