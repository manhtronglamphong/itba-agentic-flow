# Change Request Handling Guide: Mid-Flow Scope Management

## Overview
This guide explains how the Orchestrator and Phase Router handle Change Requests (CRs) that arrive during execution (typically during Phase 2 modeling or Phase 3 development).

---

## When Do Change Requests Occur?

Change Requests can arrive at any phase after Phase 1 MOM is locked:

| When | Example | Handling Path |
|------|---------|---|
| **During Phase 2 Modeling** | "Add integration with Amazon Seller Central" | Re-validate impact on Phase 2 models; escalate for scope decision |
| **During Phase 3 Solution Assessment** | "We need mobile app for order tracking" | Out of Phase 1 scope; defer to Phase 2 or next release |
| **During Development** | "Can we auto-email receipts?" | NODE_CHANGE_REQUEST_MANAGER evaluates impact |
| **Post-Go-Live** | "Add refund tracking dashboard" | Phase 2 continuation; use same process |

---

## Change Request Classification

Every CR is classified into one of 4 types:

### Type 1: Clarification (Within Phase 1 Scope)
**Definition:** A misunderstanding about what was already agreed to in Phase 1.

**Example:** "Order validation should also check for duplicate orders, right?"

**Handling:**
- Review Phase 1 MOM; was this covered?
- If YES (implicit requirement): Add to Phase 2 models; no timeline impact
- If NO (missing from MOM): Escalate to sponsor for quick decision
- **Timeline Impact:** None (or <1 day for decision)
- **Decision Owner:** BA (no sponsor approval needed if already in scope)

### Type 2: In-Scope Requirement (Missed During Phase 1)
**Definition:** A legitimate requirement that should have been captured in Phase 1, but wasn't.

**Example:** "The system must comply with WCAG accessibility standards" (compliance requirement not discussed)

**Handling:**
- Assess: Is this a legal/compliance must-have?
  - YES: Immediate incorporation into Phase 2; time extension may be needed
  - NO: Defer to Phase 2 or future release
- Impact analysis: Effort to implement? Risk?
- **Decision Owner:** Sponsor (with input from compliance/legal if applicable)
- **Timeline Impact:** Likely 1-3 week delay if approved

### Type 3: Scope Expansion (Legitimate but New)
**Definition:** A new requirement clearly outside Phase 1 scope, but business argues it's essential now.

**Example:** "Add customer-facing order tracking dashboard" (not in Phase 1 MOM scope)

**Handling:**
1. **Impact Analysis (via NODE_CHANGE_REQUEST_MANAGER):**
   - Effort estimate: X weeks of dev
   - Cost: +$Y
   - Timeline: Delay go-live by X weeks?
   - Risk: What breaks if we squeeze this in?

2. **Decision Options (present to sponsor):**
   - **Option A:** Approve CR + extend go-live date by X weeks (updated ROI, extended payback)
   - **Option B:** Approve CR + remove a lower-priority Phase 1 feature (trade-off)
   - **Option C:** Defer CR to Phase 2; don't delay Phase 1 go-live
   - **Option D:** Reject CR; release as-is; add to future backlog

3. **Decision Owner:** Executive Sponsor (this is a budget + timeline decision)
4. **Timeline Impact:** 2-6 weeks likely (depends on complexity)

### Type 4: Bug/Defect (Implementation Issue)
**Definition:** A requirement from Phase 1/2 wasn't implemented correctly; this is the fix.

**Example:** "Order validation isn't checking for email format correctly (implementation bug)"

**Handling:**
- This is a MUST-FIX; not optional
- Dev team prioritizes above other work
- No scope approval needed; it's a correction of existing requirement
- **Timeline Impact:** Depends on fix complexity (days)
- **Decision Owner:** Tech Lead (does dev schedule accommodate this?)

---

## Change Request Process (Detailed Flow)

### Step 1: CR Submission
```
Requester (stakeholder) submits CR with:
├─ CR ID (auto-generated, e.g., CR-001)
├─ Description (what change is being requested?)
├─ Justification (why is this urgent/important?)
├─ Proposed implementation (optional; how would we do it?)
├─ Urgency level (Critical | High | Medium | Low)
└─ Submitter name & date
```

### Step 2: Brain Orchestrator Initial Triage
```
Brain receives CR; immediately routes to PHASE_ROUTER for context:
├─ What phase are we in? (Phase 2 modeling vs Phase 3 dev vs post-go-live)
├─ Is Phase 1 locked? (YES, always; baseline is immutable)
├─ What's the current schedule status? (ahead, on-time, behind?)
└─ Route to NODE_CHANGE_REQUEST_MANAGER for impact analysis
```

### Step 3: NODE_CHANGE_REQUEST_MANAGER Impact Analysis
```
NODE evaluates:

Step 3a: Classify CR Type (Clarification | In-Scope | Expansion | Bug)
         ├─ If Clarification → Quick decision (BA or sponsor)
         ├─ If In-Scope → Escalate to sponsor (probably approve)
         ├─ If Expansion → Full impact analysis
         └─ If Bug → Immediate prioritization

Step 3b: If Scope Expansion, perform impact assessment:
         ├─ Effort estimate (dev weeks? QA weeks?)
         ├─ Cost impact ($? % of remaining budget?)
         ├─ Schedule impact (delay go-live by how many weeks?)
         ├─ Risk assessment (technical, schedule, quality risks?)
         └─ Trade-off analysis (extend timeline? Cut other features? Reject?)

Step 3c: Document decision options:
         ├─ Option 1: Approve + extend timeline
         ├─ Option 2: Approve + remove lower-priority feature
         ├─ Option 3: Defer to Phase 2
         └─ Option 4: Reject (go to backlog)
```

### Step 4: Escalation to Decision-Maker
```
Decision routing based on CR Type & Impact:

Minor Impact (CR-Type: Clarification):
  └─ BA approves independently
     Decision time: <1 day
     
Medium Impact (CR-Type: In-Scope Requirement):
  └─ Sponsor approves
     Decision time: 1-2 days
     Tech Lead consulted: Yes (effort confirmation)
     
Major Impact (CR-Type: Scope Expansion):
  └─ Steering Committee (Sponsor + CFO + CIO)
     Decision time: 2-5 days
     Full impact analysis required: Yes
     Trade-offs negotiated: Yes
     
Critical Impact (CR-Type: Scope Expansion affecting go-live date):
  └─ Executive leadership (CEO/COO + Sponsor + CFO)
     Decision time: 3-7 days
     Board notification may be required
```

### Step 5: Decision Documented & Communicated
```
Once decision made, NODE_CHANGE_REQUEST_MANAGER documents:

├─ CR ID + Description
├─ Decision: APPROVE | CONDITIONAL_APPROVE | DEFER | REJECT
├─ Rationale (why this decision?)
├─ If APPROVED:
│   ├─ Effort re-estimation
│   ├─ New timeline (updated go-live date if needed)
│   ├─ New cost estimate
│   ├─ Risk mitigation updates
│   └─ Approved by: [Name, Date, Signature]
├─ If CONDITIONAL:
│   ├─ Conditions that must be met
│   ├─ Trade-offs offered
│   └─ Approval pending: [Name]
├─ If DEFER:
│   ├─ Target release (Phase 2? Q4 2026?)
│   └─ Reason (why not now?)
└─ If REJECT:
    ├─ Reason (out of scope for this release)
    └─ Alternative (add to backlog for future release)

Communication:
├─ Email to requester (CR outcome)
├─ Update to risk register (if new risks introduced)
├─ Update to timeline/budget (if changes)
└─ Log in change control register (audit trail)
```

### Step 6: Execute Decision
```
If APPROVED or CONDITIONAL_APPROVE:

Dev Phase Execution:
├─ If during Phase 2: Re-run Phase 2 steps with CR scope added
├─ If during Phase 3 dev: 
│   ├─ Dev team adjusts sprint plan
│   ├─ Updated effort feeds into schedule (go-live delay?)
│   └─ Communicate timeline change to stakeholders
└─ If post-go-live: Feed into Phase 2 continuation sprint

If DEFER or REJECT:
└─ Add CR to backlog; track for future release planning
```

---

## Real-World Example: CR During Phase 3 Development

### Scenario
**Date:** June 1, 2026 (4 weeks into 12-week development)
**Planned Go-Live:** July 15, 2026

**CR Arrives:**
```
CR-045: "Add customer-facing order tracking portal"
Submitted by: VP Marketing
Urgency: High
Justification: "Customers are asking for real-time tracking visibility. 
  Our competitors offer this. We lose orders if we don't match."
Proposed Implementation: "Add web dashboard showing order status, 
  estimated delivery, shipment tracking."
```

### Triage (Brain + Phase Router)
```
1. Phase 1 baseline check: Is this in Phase 1 MOM scope?
   → NO. Phase 1 explicitly scoped: "No customer-facing portal in Phase 1"
   
2. CR Type: Scope Expansion (new requirement, out of Phase 1 scope)

3. Is this a legal/compliance must-have?
   → NO. Marketing wants it; customer desire, not mandate.
   
4. Route to: NODE_CHANGE_REQUEST_MANAGER for full impact analysis
```

### Impact Analysis (NODE_CHANGE_REQUEST_MANAGER)
```
Effort Estimate:
├─ Frontend development: 3 weeks
├─ Backend API work: 2 weeks
├─ Testing & QA: 1.5 weeks
├─ Cutover/training: 0.5 weeks
└─ Total: ~7 weeks of incremental effort

Cost Impact:
├─ Dev cost: +$70K (7 weeks × $10K/week)
├─ Infrastructure: +$1K/month (additional hosting)
└─ Total Year 1: +$82K (goes from $87K to $169K; still under $500K budget)

Schedule Impact:
├─ Current timeline: 4 weeks elapsed, 8 weeks remaining
├─ New requirement: +7 weeks
├─ New go-live date: July 15 + 7 weeks = Sept 2, 2026
├─ Delay: 7 weeks

Risk Assessment:
├─ Tech risk: Medium (new component; integration with existing API)
├─ Schedule risk: Medium (aggressive 7-week build)
├─ Quality risk: Medium (less testing time if squeezed)
└─ People risk: High (team is already committed to Phase 1 items)

Trade-Offs Analysis:
├─ Option A: Approve CR + delay go-live to Sept 2
├─ Option B: Approve CR + remove "Return automa." feature from Phase 1 
│   (saves ~3 weeks; new go-live = Aug 19)
├─ Option C: Defer tracking portal to Phase 2 (go-live on time, portal in Oct)
└─ Option D: Reject; go-live on schedule without portal
```

### Decision (Sponsor Meeting, June 1, 2026)

**Attendees:** VP Marketing (requester), CFO, CIO, Project Sponsor

**Discussion:**
```
CFO: "Delaying by 7 weeks pushes go-live to Sept. We were targeting 
      July to beat Q3 report. What's the ROI of delaying?"

VP Marketing: "Every week delay costs us $20K in lost customer orders. 
              The tracking portal will boost customer retention by 5%, 
              worth $200K/year."

CIO: "We can't compress this further. 7 weeks is realistic for solid work."

Sponsor: "OK, here's my decision: We can't delay 7 weeks. But can we 
         defer the tracking portal to Phase 2 (2 weeks after go-live) 
         and ship Phase 1 on July 15?"

VP Marketing: "If portal is Sept 1, that's 6 weeks after go-live. 
              Earlier would be better, but workable."

CIO: "Phase 2 portal can be fast-tracked; we'll have team available 
      immediately post-go-live."

DECISION: CONDITIONAL APPROVE
  ├─ Condition: Portal deferred to Phase 2 (target delivery: Aug 1)
  ├─ Phase 1 go-live: July 15 (on schedule)
  ├─ Phase 2 begins: July 16 (immediately post-go-live)
  ├─ Portal re-estimated: 4 weeks (less work once Phase 1 is stable)
  └─ Expected delivery: Aug 10, 2026
```

### Execution
```
June 2, 2026:
├─ NODE_CHANGE_REQUEST_MANAGER documents decision
├─ CR-045 status: CONDITIONAL_APPROVE (portal deferred to Phase 2)
├─ Email to VP Marketing: "Portal approval contingent on Phase 2 start July 16"
├─ Update risk register: "Post-go-live portal delivery; team must be available"
└─ Communicate to dev team: "Stay focused on Phase 1 deliverables; Phase 2 portal brief incoming"

July 15, 2026:
├─ Phase 1 goes live on schedule
└─ Team reviews Phase 1 stability

July 16, 2026:
├─ Phase 2 kickoff for tracking portal
├─ Sprint planning with portal requirements
└─ 4-week build window

Aug 10, 2026 (target):
└─ Tracking portal deployed; customers get real-time visibility
```

---

## Change Request Governance Rules

### Rule 1: Phase 1 Baseline is Immutable
Once Phase 1 MOM is signed, changes to Phase 1 scope require sponsor approval.
- Minor clarifications: BA can approve
- Anything material: Sponsor decision required
- **Exception:** Compliance/legal requirements (must be included immediately)

### Rule 2: No Unapproved Scope Creep
Every CR must be logged and evaluated against Phase 1 baseline.
- Unapproved work discovered = schedule slip + rework
- All CRs documented in Change Control Register (audit trail)

### Rule 3: Trade-offs Are Explicit
If CR approved, the trade-off is clear:
- Extend go-live date, OR
- Remove lower-priority feature, OR
- Reduce scope (partial implementation)
- **Never:** "We'll just squeeze it in" (always results in quality issues)

### Rule 4: CR Review Cadence
- CRs arriving during dev: Weekly review (Monday morning steering committee)
- CRs arriving during Phase 2 modeling: Ad-hoc (within 24 hours)
- CRs arriving post-go-live: Bi-weekly backlog review

### Rule 5: CR Cost Accounting
- Budget impact tracked in real-time
- If total CRs exceed 20% of original project cost: Escalate for scope freeze decision
- Example: Original budget $500K; CRs total $120K (24%) → Discuss scope freeze

---

## Change Request Template (in Change Control Register)

```markdown
## CR-XXX: [CR Title]

**Submitted By:** [Name] | [Date] | **Urgency:** [Critical | High | Medium | Low]

**Description:**
[What change is being requested?]

**Justification:**
[Why is this urgent/important? What business driver?]

**Type:** [Clarification | In-Scope | Scope Expansion | Bug/Defect]

**Impact Analysis:**
- Effort estimate: X weeks
- Cost impact: +$Y
- Schedule impact: Delay go-live by Z weeks
- Risk level: High | Medium | Low

**Decision Options:**
- Option A: [e.g., Approve + extend timeline]
- Option B: [e.g., Approve + remove feature X]
- Option C: [e.g., Defer to Phase 2]
- Option D: [e.g., Reject]

**Decision Made:** [APPROVE | CONDITIONAL_APPROVE | DEFER | REJECT]

**Approved By:** [Name, Date, Signature]

**Rationale:**
[Why was this decision made?]

**If Approved:**
- Updated effort: X weeks
- Updated go-live date: [Date]
- Owner responsible for delivery: [Name]
- Risk mitigation: [What's our plan to manage risks?]

**Audit Trail:**
- Submitted: [Date]
- Decision made: [Date]
- Implemented: [Date] or Deferred to [Release]
- Closed: [Date]
```

---

## Summary: CR Handling During Change Request Mid-Flow

| Phase | CR Arrival | Decision Time | Owner | Escalation Path |
|-------|-----------|---|---|---|
| Phase 2 Modeling | "Add requirement X" | 1-2 days | Sponsor | BA → Sponsor → Steering |
| Phase 3 Dev | "Need feature Y" | 2-3 days | Tech Lead + Sponsor | BA → Tech Lead → Sponsor |
| During Go-Live | "Critical bug Z" | <4 hours | CIO | Tech Lead → CIO (escalate immediately) |
| Post-Go-Live | "Add portal" | 1 week | Sponsor | BA → Sponsor → Phase 2 backlog |

**Golden Rule:** _Always validate CR against Phase 1 immutable baseline. If it's out of scope, escalate for sponsor decision. Never silently absorb scope creep._

