---
node_id: NODE_SRS_BUILDER
phase: phase_2_modeling
step: 6
babok_kas: ["5"]
babok_tasks: ["5.1 Specify and Model Requirements"]
babok_techniques: ["10.22 Functional Decomposition", "10.30 Non-Functional Requirements Analysis", "10.9 Business Rules Analysis", "10.12 Data Dictionary"]
---

# Node: SRS Builder (Software Requirements Specification for Dev Team)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_6` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_BPMN_ARCHITECT.json`
- `workspace/context_memory/NODE_ERD_STATE_MODELER.json`
- `workspace/context_memory/NODE_SEQUENCE_INTERACTION.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_SRS_BUILDER.json` (validated against `schema/node_contracts.json → NODE_SRS_BUILDER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_SRS_BUILDER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Translates Phase 2 models (BPMN, ERD, Sequence diagrams) into a Software Requirements Specification (SRS) for development team. Language: technical, precise, testable.

## Input Contract
```json
{
  "bpmn_architecture": "object (tasks, gateways, system interactions)",
  "erd_data_model": "object (entities, attributes, relationships)",
  "sequence_diagrams": "object (API specifications, flows)",
  "confirmed_requirements": "array (from Phase 1 MOM)"
}
```

## Output Format (Markdown SRS)

```markdown
# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## [Project Name]

---

## 1. INTRODUCTION

**Document Purpose:** Define functional, non-functional, and constraint requirements for development team.

**Target Audience:** Developers, QA, Tech Lead

**Related Documents:**
- BRD (Business Requirements Document)
- Phase 1 MOM (confirmed need, stakeholders)
- BPMN Diagram (process flow)
- ERD Diagram (data structure)
- API Specifications (system interactions)

---

## 2. FUNCTIONAL REQUIREMENTS

### 2.1 Order Validation Module
**REQ-F-001:** System shall validate order data upon receipt

**Description:** When an order is received (via Shopify API webhook), the system must validate:
- Customer email format matches regex: `^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$`
- Order contains at least 1 item (item_quantity ≥ 1)
- Total amount > 0
- Customer address has street, city, state, ZIP

**Input:** Order record (JSON) from Shopify webhook
**Output:** Validation result (PASS | FAIL with error_code)
**Error Codes:**
- VE-001: Invalid email format
- VE-002: No items in order
- VE-003: Total amount ≤ 0
- VE-004: Incomplete address

**Performance:** Validation completes in <500ms
**Success Criteria:** All 4 validation checks pass; no errors

**Related BPMN Task:** TASK-001 (Validate Order Data)
**Related Requirement:** REQ-F-001 from Phase 1 MOM

---

### 2.2 Inventory Integration Module
**REQ-F-002:** System shall check inventory availability via Inventory API

**Description:** For each item in order, query Inventory System to confirm stock:
- Call: GET /api/inventory/check-stock?sku={sku}&qty={qty}
- Expected Response: {in_stock: true|false, available_qty: integer}
- If in_stock=true and available_qty ≥ requested_qty, proceed
- If in_stock=false or insufficient qty, mark item as exception

**Timeout:** 5 seconds; if no response, retry 3x with 1s backoff; if all fail, escalate
**Related BPMN Task:** TASK-002 (Check Inventory)
**Related Requirement:** REQ-F-03 from Phase 1 MOM

---

### 2.3 Order State Machine
**REQ-F-003:** System shall enforce Order state transitions

**Valid States:** NEW → VALIDATED → PAID → PICKING → PACKED → SHIPPED → DELIVERED → CLOSED

**State Transition Rules:**
- NEW → VALIDATED: Only after validate_order() succeeds
- VALIDATED → PAID: Only after payment_confirmed event received
- No backward transitions allowed (except RETURNED → REFUNDED → CLOSED)
- CLOSED is terminal state (no more transitions)

**State Timeout Rules:**
- If order stays in PAID state >4 hours, escalate to Order Specialist
- If order stays in PICKING state >2 hours, escalate to Warehouse Manager

**Related ERD:** Order entity; order_status attribute

**Related Requirement:** REQ-F-04 from Phase 1 MOM

---

### 2.4 Exception Handling Workflow
**REQ-F-004:** System shall handle exceptions (out-of-stock, validation failures)

**Exception Types:**
1. Validation Error → Auto-notify customer; escalate to Order Specialist
2. Out-of-Stock → Hold order; wait for restock; notify customer of delay
3. Timeout from Inventory API → Retry logic; if persist, escalate
4. Payment Failure → Auto-retry payment; if fail, cancel order

**Escalation Rules:**
- Email Order Specialist immediately if exception is not auto-resolvable
- Provide full context: order ID, item, error code, action taken

**Related BPMN Gateway:** GATE-001 (Exception handling)
**Related Requirement:** REQ-F-05 from Phase 1 MOM

---

## 3. NON-FUNCTIONAL REQUIREMENTS

### 3.1 Performance
**REQ-NF-001:** Order processing latency
- 95th percentile: <200ms from order received to state change
- 99th percentile: <500ms

**REQ-NF-002:** Throughput
- System shall handle 100 concurrent order submissions
- System shall process 10K orders/hour (during peak)

**REQ-NF-003:** API Response Time
- All GET requests: <200ms (p95)
- All POST requests: <500ms (p95)
- All external API calls: <2s (p95), timeout >5s

### 3.2 Availability
**REQ-NF-004:** System Uptime
- Target: 99.9% availability
- Maximum downtime: 43 minutes/month
- Maintenance window: Saturday 2-4am (no more than 2x/month)

### 3.3 Data Integrity
**REQ-NF-005:** Data Accuracy
- No duplicate orders (order_id is unique PK)
- No orphaned items (every order_item must reference valid order)
- Referential integrity: foreign keys enforced at DB level

**REQ-NF-006:** Audit Trail
- Log all state changes (Order.updated_by, updated_at)
- Log all API calls (timestamp, caller, action, result)
- Retention: 7 years

### 3.4 Security
**REQ-NF-007:** Authentication & Authorization
- All API calls require Bearer token (OAuth 2.0)
- Role-based access control (RBAC):
  - Order Specialist: Can view/update all orders, escalate exceptions
  - Warehouse Worker: Can view assigned pick lists, mark as complete
  - Finance: Can view orders and payments (read-only)

**REQ-NF-008:** Data Protection
- All customer data encrypted at rest (AES-256)
- All API calls use HTTPS TLS 1.2+
- PII (customer email, address) masked in logs

### 3.5 Scalability
**REQ-NF-009:** Database Scaling
- Support 10M+ order records
- Database partition by order_date (monthly)
- Index on status, customer_id, created_date for fast queries

---

## 4. SYSTEM INTERFACES

### 4.1 Shopify API Integration
**API:** GET /rest/admin/api/2024-01/orders.json

**Authentication:** Bearer token (provided by Shopify)

**Webhook:** Shopify sends POST to /api/webhooks/shopify/orders when order created

**Schema:** [Full JSON schema reference]

**Error Handling:** Retry 3x on 5xx errors; ignore 404 (order deleted); escalate on auth error

### 4.2 Inventory System API
**API:** GET /api/inventory/check-stock?sku={sku}&qty={qty}

**Response:** {in_stock: boolean, available_qty: integer}

**Error Codes:** 200 (success), 404 (SKU not found), 500 (server error), timeout

**Timeout:** 5 seconds

**Retry:** 3x with exponential backoff (1s, 2s, 4s)

---

## 5. DATABASE SCHEMA (ERD SUMMARY)

**Entities:**
- Order (order_id PK, customer_id FK, status, total_amount, created_at, ...)
- OrderItem (order_item_id PK, order_id FK, product_id FK, qty, unit_price, ...)
- Product (product_id PK, sku UK, name, price, ...)
- Shipment (shipment_id PK, order_id FK, status, tracking_number, ...)
- Return (return_id PK, order_id FK, status, request_date, ...)

**Constraints:**
- Order.status ENUM ('NEW', 'VALIDATED', 'PAID', 'PICKING', 'PACKED', 'SHIPPED', 'DELIVERED', 'CLOSED')
- OrderItem.qty > 0
- Order.total_amount > 0
- Foreign key constraints enforced

---

## 6. ASSUMPTIONS & DEPENDENCIES

**Assumptions:**
- Shopify API remains stable; no breaking changes
- Inventory System API available 24/7 (99.9% uptime)
- Payment processor (Stripe) handles payment retries
- Infrastructure supports auto-scaling (Kubernetes recommended)

**Dependencies:**
- Shopify API integration (must be built/configured first)
- Inventory System API (must exist or be built)
- OAuth 2.0 auth provider (e.g., Auth0)
- Message queue (e.g., RabbitMQ or AWS SQS) for async notifications

---

## 7. ACCEPTANCE CRITERIA

Each requirement must pass acceptance tests before considered "done."

**Test Categories:**
- Unit tests (individual functions)
- Integration tests (API interactions)
- End-to-end tests (full order flow)
- Performance tests (load, latency)
- Security tests (auth, encryption)

---

## 8. GLOSSARY

| Term | Definition |
|---|---|
| Order | Record of customer purchase (1+ items, total amount, delivery address) |
| SKU | Stock Keeping Unit; unique product identifier |
| Shipment | Physical package containing order items |
| Escalation | Manual review by Order Specialist when system cannot auto-resolve |

---

## APPROVALS

| Role | Name | Date | Signature |
|---|---|---|---|
| Tech Lead | [Name] | TBD | [Sig] |
| QA Lead | [Name] | TBD | [Sig] |
| Architect | [Name] | TBD | [Sig] |
```

## Quality Checklist
- ✓ Each requirement has unique ID (REQ-F-XXX, REQ-NF-XXX)
- ✓ Each requirement is testable (acceptance criteria clear)
- ✓ All Phase 1 requirements mapped to SRS items
- ✓ API specs included with examples
- ✓ Error handling explicit (no "happy path only")
- ✓ Performance expectations stated
- ✓ Dev team can estimate effort based on SRS
