---
node_id: NODE_BRD_WRITER
phase: phase_2_modeling
step: 6
babok_kas: ["5"]
babok_tasks: ["5.1 Specify and Model Requirements"]
babok_techniques: ["10.22 Functional Decomposition"]
---

# Node: BRD Writer (Business Requirements Document for Sponsors)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_6` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`
- `workspace/context_memory/NODE_AS_IS_MAPPER.json`
- `workspace/context_memory/NODE_TO_BE_DESIGNER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_BRD_WRITER.json` (validated against `schema/node_contracts.json → NODE_BRD_WRITER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_BRD_WRITER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Synthesizes Phase 1 & 2 findings into a Business Requirements Document (BRD) for executive/sponsor audience. Language: business-friendly, ROI-focused, minimal technical jargon.

## Input Contract
```json
{
  "mom_document": "object (Phase 1 immutable baseline)",
  "gap_analysis": "object (capability gaps from Step 4)",
  "as_is_to_be": "object (As-Is and To-Be process summaries)"
}
```

## Output Format (Markdown BRD)

```markdown
# BUSINESS REQUIREMENTS DOCUMENT (BRD)
## [Project Name]

---

## EXECUTIVE SUMMARY

**Business Opportunity:** [1-2 sentences on business driver and expected benefit]

**Requested Solution:** [1-2 sentences on what is being proposed]

**Expected Business Impact:**
| Metric | Current | Target | ROI Impact |
|---|---|---|---|
| Order Processing Time | 48 hours | <2 hours | +30% revenue (faster fulfillment = faster repeat orders) |
| Error Rate | 5% | <0.5% | -$100K/year (fewer customer credits) |
| Processing Cost | $5/order | $2/order | -$60K/year (60K orders × $3 savings) |

**Project Cost (Estimated):** $150K - $250K

**Expected Payback:** 12-18 months

---

## BUSINESS CONTEXT

**Why Now?**
[Explain urgency: competitor activity, customer feedback, compliance requirement, etc.]

**Stakeholder Alignment:**
- Executive Sponsor: [Name/Title] - APPROVED
- Process Owner: [Name/Title] - ENGAGED
- Key SMEs: [List]

---

## PROBLEM STATEMENT

**Current State Pain:**
[In business terms, not technical. E.g., "Orders are processed manually, causing 48-hour delays and 5% error rate, leading to customer complaints and missed sales opportunities"]

**Impact on Business:**
- Revenue Impact: [e.g., "5% of high-value orders are lost to competitors during 48-hour wait"]
- Cost Impact: [e.g., "$100K/year in customer credits due to errors"]
- Operational Impact: [e.g., "Order team works weekends to meet deadlines"]

**Root Causes:**
[From Phase 1 Root Cause Analysis, translated to business language]
- Manual order entry is slow and error-prone
- No real-time inventory visibility
- Shipper integration is manual (email coordination)

---

## DESIRED FUTURE STATE

**What Success Looks Like:**
[Describe operational transformation in business terms]

Orders are processed end-to-end in under 2 hours, with near-zero errors:
- Automated order import from e-commerce platform (no manual entry)
- Real-time inventory checking (automatic hold/backorder logic)
- Automated shipper integration (no manual coordination)

**Success Metrics (KPIs):**
| Metric | Target | Owner | Measurement |
|---|---|---|---|
| Order Processing Time | <2 hours | Operations | System transaction log; weekly report |
| Data Accuracy | 99%+ | Tech | Weekly audit; exception log |
| Customer Satisfaction (Returns) | 4.5/5 | Marketing | NPS survey; complaint log |
| System Uptime | 99.9% | IT Ops | Monitoring dashboard; SLA tracking |

**Capabilities Needed:**
[From gap analysis, in business language]
1. Real-time order synchronization from Shopify
2. Automated inventory allocation
3. Exception management workflow (for out-of-stock orders)
4. Shipper integration API

---

## SCOPE

**In Scope:**
- Order fulfillment process automation
- Real-time inventory integration
- Automated exception handling
- Shipper API integration

**Out of Scope:**
- New payment processing system (handle in separate initiative)
- International shipping (Phase 2 enhancement)
- Customer-facing order tracking portal (separate project)

**Constraints:**
- Budget: $500K max
- Timeline: Must go live by Q3 2026
- Compliance: Must meet GDPR requirements

---

## BUSINESS VALUE

**Quantified Benefits:**
1. **Revenue Growth:** +$180K/year (faster order fulfillment enables 3-5% sales increase)
2. **Cost Reduction:** -$160K/year (labor savings, fewer credits, reduced error handling)
3. **Customer Satisfaction:** +0.8 points NPS (faster delivery, fewer errors)
4. **Operational Efficiency:** 40 fewer overtime hours/week (automation reduces manual work)

**Total Year-1 Benefit:** ~$340K - $360K

**Payback Period:** 12-18 months

---

## RISKS & MITIGATION

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Scope Creep | High | High | Formal change control; Phase Router validation |
| Vendor API changes | Medium | High | Establish API SLA; negotiate notice period |
| Staff Resistance | Medium | Medium | Early engagement; retraining; offer career growth |
| Budget overrun | Low | High | Phased delivery; reserve 20% contingency |

---

## IMPLEMENTATION APPROACH

**Phase 1 (Week 1-4):** Foundation
- Set up Shopify API integration
- Build exception handling workflow
- Deploy to test environment

**Phase 2 (Week 5-8):** Validation
- User acceptance testing with Order team
- Performance & load testing
- Address defects

**Phase 3 (Week 9-10):** Deployment
- Cutover from legacy system
- Go-live with 24/7 support
- Monitor for issues

**Go-Live Date:** [Target date, aligned with Q3 2026]

---

## APPROVALS

| Role | Name | Date | Signature |
|---|---|---|---|
| Executive Sponsor | [Name] | TBD | [Sig] |
| CFO (Budget Approval) | [Name] | TBD | [Sig] |
| CIO (IT Approval) | [Name] | TBD | [Sig] |

---

## NEXT STEPS

1. Sponsor approval of this BRD (by [date])
2. Finance approval of budget (by [date])
3. Proceed to Solution Assessment (Phase 3 Step 8)
```

## Quality Checklist
- ✓ Business language (no technical jargon)
- ✓ Clear ROI and payback period
- ✓ All success metrics tied to Phase 1 KPIs
- ✓ Risks and mitigation documented
- ✓ Approvals clearly identified
- ✓ Next steps explicit
