# 05 — Integrations (Third-Party APIs & Systems)

Vendor-specific knowledge: API surfaces, auth models, rate limits, integration patterns, and known pitfalls.

## Subfolders

| Folder | Example vendors |
|---|---|
| `payment_gateways/` | Stripe, Coinbase Commerce, VNPay, MoMo, ZaloPay, PayPal |
| `crm/` | Salesforce, HubSpot, Zoho |
| `messaging/` | Slack, MS Teams, Twilio (SMS), SendGrid (email) |

## Primary consumers

- `NODE_SOLUTION_PROPOSER` — picks vendors based on fit + integration cost
- `NODE_IMPACT_RISK_ANALYZER` — flags vendor lock-in, SLA gaps, data-residency concerns
- `NODE_SRS_BUILDER` — references API contracts when writing integration requirements

## File template

Each vendor file should document:
1. **Purpose** — what it does
2. **Auth** — OAuth, API key, token type
3. **Core endpoints** — most-used endpoints with request/response shape
4. **Rate limits** — per-minute / daily quotas
5. **Webhooks** — events emitted + delivery guarantees
6. **Pricing model** — per-transaction / monthly / tiered
7. **Known gotchas** — real-world issues learned from production
8. **Source** — official docs URL + last-verified date

## Adding a new integration

1. Create `05_integrations/{category}/{vendor}_{area}.md`.
2. Cross-link from relevant domain files (e.g. `fintech_crypto.md` → `coinbase_commerce.md`).
3. If the vendor's API surface is large, split into multiple files: `stripe_payments.md`, `stripe_billing.md`, `stripe_connect.md`.
