---
node_id: NODE_BDD_ACCEPTANCE_CRITERIA
phase: phase_2_modeling
step: 6
babok_kas: ["5"]
babok_tasks: ["5.1 Specify and Model Requirements"]
babok_techniques: ["10.1 Acceptance and Evaluation Criteria", "10.47 Use Cases and Scenarios"]
---

# Node: BDD Acceptance Criteria Writer (Gherkin/Given-When-Then)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_6` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_SRS_BUILDER.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/NODE_BPMN_ARCHITECT.json`

**MUST WRITE** output to `workspace/context_memory/NODE_BDD_ACCEPTANCE_CRITERIA.json` (validated against `schema/node_contracts.json → NODE_BDD_ACCEPTANCE_CRITERIA`).

**On gate failure:** log to `workspace/feedback_loop/NODE_BDD_ACCEPTANCE_CRITERIA__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Translates SRS requirements into Behavior-Driven Development (BDD) acceptance criteria using Gherkin syntax. Format: Given-When-Then (GWT). Executable test cases that bridge business logic and QA.

## Input Contract
```json
{
  "srs_requirements": "array (from NODE_SRS_BUILDER; each requirement)",
  "confirmed_acceptance_criteria": "array (from Phase 1 MOM)",
  "bpmn_processes": "object (process flows that define behavior)"
}
```

## Output Format (Gherkin Feature Files)

```gherkin
# Feature: Order Fulfillment
## orderfulfillment.feature

Feature: Order Fulfillment Process
  As an Order Specialist
  I want orders to be validated and processed automatically
  So that we can fulfill orders quickly and accurately

  Background:
    Given the Inventory System is online and responding
    And the Shopify API is available
    And I have authentication token with "Order Specialist" role

  # ========================================
  # Scenario 1: Happy Path - Valid Order
  # ========================================
  
  Scenario: Valid order is accepted and moves to VALIDATED state
    Given a new order with the following details:
      | Field | Value |
      | customer_email | john@example.com |
      | order_total | 150.00 |
      | items_count | 2 |
      | customer_address | 123 Main St, Portland, OR 97201 |
    
    And the order contains the following items:
      | SKU | Quantity | Unit Price |
      | PROD-001 | 1 | 100.00 |
      | PROD-002 | 1 | 50.00 |
    
    And all items are in stock in the Inventory System:
      | SKU | Available Qty |
      | PROD-001 | 50 |
      | PROD-002 | 100 |
    
    When the order is submitted via Shopify API webhook
    Then the order state should be VALIDATED
    
    And an order record should exist in the database with:
      | Field | Value |
      | status | VALIDATED |
      | total_amount | 150.00 |
      | item_count | 2 |
    
    And the system should log:
      | Action | Timestamp | Status |
      | Order received | <timestamp> | NEW |
      | Validation started | <timestamp> | IN_PROGRESS |
      | Validation passed | <timestamp> | VALIDATED |
    
    And response time should be less than 500ms

  # ========================================
  # Scenario 2: Invalid Email Address
  # ========================================
  
  Scenario: Order with invalid email is rejected
    Given a new order with:
      | customer_email | invalid-email |
      | order_total | 100.00 |
      | items_count | 1 |
    
    When the order is submitted via Shopify API webhook
    Then the order state should remain NEW
    
    And the system should return error code VE-001 (Invalid email format)
    
    And the Order Specialist should receive notification:
      | Field | Value |
      | subject | Order Validation Failed: Order #12345 |
      | body | [Contains order ID, error code, customer email] |
    
    And the customer should receive email:
      | subject | Order Validation Failed |
      | body | [Polite message asking to resubmit with corrected email] |

  # ========================================
  # Scenario 3: Out of Stock Item
  # ========================================
  
  Scenario: Order with out-of-stock item is held pending restock
    Given a new order with item PROD-001 (quantity: 10)
    And Inventory System shows PROD-001 available quantity: 5 (less than requested 10)
    
    When the order is submitted
    Then the order state should be VALIDATED (validation passes)
    
    But the system should flag item as exception:
      | Field | Value |
      | item_sku | PROD-001 |
      | requested_qty | 10 |
      | available_qty | 5 |
      | status | PARTIAL_AVAILABLE |
    
    And the order should transition to EXCEPTION state (not PICKING)
    
    And Order Specialist should receive task:
      | Action | Description |
      | Review Exception | Item PROD-001 has 5 available but 10 requested. Options: Wait for restock, partial shipment, or cancel item. |
    
    And the system should send customer email:
      | subject | Order Update: Item Availability |
      | body | Item PROD-001 has limited availability. Your order will be fulfilled when stock is available. Estimated 3 days. |

  # ========================================
  # Scenario 4: Inventory API Timeout
  # ========================================
  
  Scenario: System retries when Inventory API times out
    Given a new order with item PROD-001
    And Inventory System is slow (response time > 5 seconds)
    
    When the order is submitted
    Then the system should attempt to call Inventory API
    
    And on first timeout (no response within 5s):
      | Action | Timing |
      | Call 1 - Timeout | T=0s to 5s (no response) |
      | Delay | +1s |
      | Call 2 - Timeout | T=6s to 11s (no response) |
      | Delay | +2s |
      | Call 3 - Timeout | T=13s to 18s (no response) |
    
    And after 3 failed retries:
      | Action | Outcome |
      | Escalate to Order Specialist | Task created: "Inventory System unavailable; manual stock check required" |
      | Customer Notification | Email sent: "Processing delayed; we'll update you within 1 hour." |
    
    And order state should be EXCEPTION (not VALIDATED)

  # ========================================
  # Scenario 5: Concurrent Order Processing
  # ========================================
  
  Scenario: System processes multiple concurrent orders without data corruption
    Given 100 concurrent orders submitted simultaneously
    And all orders are valid (data quality check)
    And all items are in stock
    
    When all 100 orders are submitted via webhook in parallel
    Then all 100 orders should complete processing within 5 minutes
    
    And no duplicate order records should be created (100 unique order IDs)
    
    And no orphaned line items should exist (all items linked to valid orders)
    
    And database referential integrity should be maintained:
      | Check | Result |
      | Foreign key constraints | All valid |
      | No null required fields | All populated |
      | Unique constraints | No duplicates |
    
    And performance metrics should show:
      | Metric | Target | Actual |
      | P95 latency | <500ms | [Recorded] |
      | Throughput | 100+ orders/min | [Recorded] |

  # ========================================
  # Scenario 6: Order State Transitions
  # ========================================
  
  Scenario: Order follows valid state machine transitions
    Given an order in NEW state
    
    When order validation succeeds
    Then order state should change to VALIDATED
    
    When payment is confirmed
    Then order state should change to PAID
    
    When warehouse receives the order
    Then order state should change to PICKING
    
    When picking is complete
    Then order state should change to PACKED
    
    When shipper confirms shipment
    Then order state should change to SHIPPED
    
    When customer receives package
    Then order state should change to DELIVERED
    
    # Validate backward transitions are prevented
    When system attempts invalid transition (DELIVERED → NEW)
    Then transition should be rejected with error "Invalid state transition"

  # ========================================
  # Scenario 7: Audit Trail Logging
  # ========================================
  
  Scenario: All order state changes are logged for audit
    Given an order is created and moves through states: NEW → VALIDATED → PAID → SHIPPED
    
    Then audit log should contain entries:
      | Timestamp | Action | Before State | After State | User | System |
      | 2026-04-23T10:00:00Z | Order created | [null] | NEW | shopify-api | Order System |
      | 2026-04-23T10:00:05Z | Validation passed | NEW | VALIDATED | order-system | Order System |
      | 2026-04-23T10:01:00Z | Payment confirmed | VALIDATED | PAID | payment-processor | Order System |
      | 2026-04-23T10:05:00Z | Shipment created | PAID | SHIPPED | shipper-api | Order System |
    
    And audit logs should be immutable (no updates to historical entries)
    
    And access to audit logs should be restricted to Finance and Compliance roles only

  # ========================================
  # Scenario 8: Integration with External Systems
  # ========================================
  
  Scenario: Order creation triggers automatic Shipper API call
    Given an order is in PACKED state (ready to ship)
    And Shipper API integration is configured
    
    When system triggers shipment creation
    Then system should call Shipper API:
      | Endpoint | POST /api/shipments |
      | Request Body | { order_id: "123", items: [...], delivery_address: "..." } |
      | Expected Response | { shipment_id: "456", tracking_number: "1Z999..." } |
    
    And response should be logged in order record:
      | Field | Value |
      | shipment_id | 456 |
      | tracking_number | 1Z999... |
    
    And customer should receive email:
      | subject | Your order has shipped! |
      | body | Tracking number: 1Z999... [Link to track] |

  # ========================================
  # Scenario 9: Error Scenarios
  # ========================================
  
  Scenario Outline: Validation errors are handled gracefully
    Given an order with invalid <field> value
    
    When order is submitted
    Then validation should fail with error code <error_code>
    
    And order state should remain NEW
    
    And error response should include:
      | Field | Value |
      | error_code | <error_code> |
      | error_message | <message> |
      | field_name | <field> |
    
    Examples:
      | field | value | error_code | message |
      | email | "not-an-email" | VE-001 | Invalid email format |
      | total_amount | -50 | VE-003 | Order total must be positive |
      | item_qty | 0 | VE-002 | Order must contain at least 1 item |
      | zip_code | "" | VE-004 | Incomplete address |

---

# Feature: Exception Handling
## exceptionhandling.feature

Feature: Order Exception Management
  As an Order Specialist
  I want to be notified of exceptions and have tools to resolve them
  So that I can handle edge cases and keep orders flowing

  Scenario: Order Specialist receives exception task and can resolve it
    Given an order in EXCEPTION state due to out-of-stock item
    
    When system creates exception task in queue
    Then Order Specialist dashboard should display:
      | Field | Value |
      | task_type | Out of Stock |
      | order_id | [123] |
      | sku | PROD-001 |
      | action_required | [Review Options] |
    
    When Order Specialist clicks "Approve Partial Shipment"
    Then:
      | Action | Result |
      | Order items modified | Reduce PROD-001 qty from 10 to 5 |
      | Order state updated | EXCEPTION → PICKING |
      | Inventory allocated | 5 units reserved |
      | Customer notified | Email sent: "We're shipping part of your order now..." |
```

## Quality Checklist
- ✓ Each Scenario is independent (can run in any order)
- ✓ Given-When-Then structure clear
- ✓ All acceptance criteria testable (testable = can be automated)
- ✓ Both happy path and exception paths covered
- ✓ All Phase 1 success metrics addressed
- ✓ QA team can write automated test code from these scenarios
- ✓ Business stakeholder can read and verify scenarios match their understanding

## Integration with QA
These feature files are input to BDD test frameworks (Cucumber, Behave, etc.). QA writes step definitions to automate these tests.

```python
# Example: Step definition in Python (Behave)
@given('a new order with the following details')
def step_create_order_with_details(context):
    context.order = {
        'customer_email': context.table.rows[0][1],
        'order_total': context.table.rows[1][1],
        # ... etc
    }

@when('the order is submitted via Shopify API webhook')
def step_submit_order(context):
    response = context.api_client.post('/api/webhooks/shopify/orders', 
                                        json=context.order)
    context.response = response

@then('the order state should be VALIDATED')
def step_verify_order_state(context):
    assert context.response.json()['status'] == 'VALIDATED'
    # ... additional assertions
```
