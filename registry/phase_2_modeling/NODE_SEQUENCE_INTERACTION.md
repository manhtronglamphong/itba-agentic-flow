---
node_id: NODE_SEQUENCE_INTERACTION
phase: phase_2_modeling
step: 5
babok_kas: ["5"]
babok_tasks: ["5.1 Specify and Model Requirements"]
babok_techniques: ["10.42 Sequence Diagrams", "10.24 Interface Analysis"]
---

# Node: Sequence & Interaction Diagrammer (API/Microservice Flows)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_5` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_BPMN_ARCHITECT.json`
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`

**MUST WRITE** output to `workspace/context_memory/NODE_SEQUENCE_INTERACTION.json` (validated against `schema/node_contracts.json → NODE_SEQUENCE_INTERACTION`).

**On gate failure:** log to `workspace/feedback_loop/NODE_SEQUENCE_INTERACTION__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Creates Sequence Diagrams (lifelines, interactions) and Use Case diagrams for system-to-system interactions, API calls, and microservice choreography. Complements BPMN with technical interaction detail.

## BABOK Technique
- **Sequence Diagram:** Visualizes interactions between actors (roles/systems) over time
- **Use Case Diagram:** Defines what a system does from an external perspective
- **Collaboration Diagram:** Shows component interactions and dependencies

## Input Contract
```json
{
  "bpmn_architecture": "object (from NODE_BPMN_ARCHITECT; identifies system interactions)",
  "system_interactions": [
    "array (from gap_analysis or BPMN; which systems talk to which?)"
  ],
  "api_requirements": [
    "array (from Phase 1 MOM; e.g., 'Must integrate with Shopify API')"
  ]
}
```

## Processing Rules

1. **Identify All System Interactions:**
   - From BPMN, extract every system-to-system message
   - For each interaction: What API call? What request/response?
   - What happens if API fails? Timeout?

2. **Create Sequence Diagram for Each Major Flow:**
   - Actors/lifelines on top (Order System, Inventory System, Shipper API, etc.)
   - Time flowing downward
   - Messages shown as arrows with labels
   - Include:
     - Synchronous calls (request-response, solid arrows)
     - Asynchronous messages (fire-and-forget, dashed arrows)
     - Return values
     - Error handling

3. **Define Use Cases:**
   - "Order Fulfillment" use case
   - Actors: End-User, Order System, Inventory System, Warehouse System, Shipper
   - Flows: Happy path, exception paths

4. **Detail Each API Interaction:**
   - API endpoint (e.g., POST /api/orders)
   - Request schema (JSON or XML structure)
   - Response schema
   - Success codes (200, 201)
   - Error codes (400, 404, 500)
   - Timeout value (e.g., "5 seconds")
   - Retry logic (e.g., "Retry 3x with exponential backoff")

## Output Format (JSON + Diagrams)

```json
{
  "sequence_interaction_diagrams": {
    "sequence_diagrams": [
      {
        "diagram_name": "string (e.g., 'Order Validation & Inventory Check')",
        "filename": "string (e.g., 'sequence_order_validation.mermaid')",
        "actors_lifelines": ["array (Order System, Inventory API, Database)"],
        "main_flow": [
          {
            "sequence": "integer (1, 2, 3, ...)",
            "from_actor": "string",
            "to_actor": "string",
            "message": "string (e.g., 'POST /api/inventory/check-stock')",
            "message_type": "enum (Synchronous | Asynchronous)",
            "expected_response": "string (e.g., '{\"in_stock\": true, \"quantity\": 10}')",
            "response_time_sla": "string (e.g., '<500ms')",
            "error_handling": "string (e.g., 'If timeout >5s, escalate; if 404, mark as unknown item')"
          }
        ],
        "exception_flows": [
          {
            "exception_scenario": "string (e.g., 'Inventory API returns 500 error')",
            "handling": "string (e.g., 'Retry 3x with 1s backoff; escalate if still fails')"
          }
        ]
      }
    ],
    
    "use_case_diagrams": [
      {
        "use_case_name": "string (e.g., 'Order Fulfillment')",
        "filename": "string (e.g., 'usecase_order_fulfillment.mermaid')",
        "primary_actor": "string (who initiates this use case?)",
        "secondary_actors": ["array (systems involved)"],
        "happy_path": [
          "string (step 1)",
          "string (step 2)",
          "string (step n)"
        ],
        "exception_paths": [
          {
            "exception": "string (e.g., 'Order validation fails')",
            "steps": ["array of steps in exception flow"]
          }
        ],
        "preconditions": ["array (e.g., 'Customer must be authenticated')"],
        "postconditions": ["array (e.g., 'Order record created in database')"]
      }
    ],
    
    "api_specifications": [
      {
        "api_id": "string (e.g., 'SHOPIFY-ORDERS-API')",
        "system": "string (e.g., 'Shopify')",
        "endpoint": "string (e.g., 'GET /rest/admin/api/2024-01/orders.json')",
        "http_method": "enum (GET | POST | PUT | DELETE | PATCH)",
        "purpose": "string (e.g., 'Fetch new orders for fulfillment')",
        
        "request": {
          "headers": [
            {
              "header": "string (e.g., 'Authorization')",
              "value": "string (e.g., 'Bearer {api_token}')",
              "required": "boolean"
            }
          ],
          "query_parameters": [
            {
              "param": "string (e.g., 'status')",
              "type": "string (e.g., 'enum[pending, fulfilled, cancelled]')",
              "required": "boolean"
            }
          ],
          "body_schema": "string (JSON schema or example)"
        },
        
        "response": {
          "success_codes": ["array (e.g., '200', '201')"],
          "body_schema": "string (JSON schema or example)",
          "error_codes": [
            {
              "code": "integer (e.g., 400)",
              "meaning": "string (e.g., 'Bad request')",
              "handling": "string (e.g., 'Log error; do not retry')"
            },
            {
              "code": "integer (e.g., 429)",
              "meaning": "string (e.g., 'Rate limited')",
              "handling": "string (e.g., 'Retry after Retry-After header')"
            }
          ]
        },
        
        "sla": {
          "response_time_p95": "string (e.g., '500ms')",
          "availability": "string (e.g., '99.9%')",
          "timeout_value": "string (e.g., '5 seconds')"
        },
        
        "reliability": {
          "retry_strategy": "string (e.g., '3 retries with exponential backoff: 1s, 2s, 4s')",
          "circuit_breaker": "string (e.g., 'If 5 consecutive failures, circuit open for 1 min')",
          "fallback": "string (e.g., 'If API down, use cached data if <1hr old; else escalate')"
        },
        
        "security": {
          "authentication": "string (e.g., 'OAuth 2.0 Bearer token')",
          "data_sensitivity": "enum (Public | Internal | Confidential | Restricted)",
          "encryption": "string (e.g., 'HTTPS TLS 1.2+')"
        },
        
        "monitoring": {
          "success_metric": "string (e.g., 'HTTP 200-299')",
          "failure_metric": "string (e.g., 'HTTP 4xx, 5xx, or timeout')",
          "alert_on": "string (e.g., 'If error rate >5% in 5min window')"
        }
      }
    ],
    
    "requirements_mapping": [
      {
        "requirement_id": "string (from Phase 1 MOM, e.g., 'REQ-F02')",
        "requirement_text": "string (e.g., 'System shall integrate with Shopify API')",
        "sequence_diagram_reference": "string (which diagram implements this?)",
        "api_endpoints_involved": ["array (e.g., 'SHOPIFY-ORDERS-API')"],
        "acceptance_criteria": "string (How will we verify this requirement is met?)"
      }
    ]
  }
}
```

## Mermaid Sequence Diagram Template
```mermaid
sequenceDiagram
    actor Buyer as Buyer
    participant Shop as Shopify<br/>(Order System)
    participant OMS as Our Order<br/>Management
    participant Inv as Inventory<br/>System
    participant Shipper as Shipper<br/>API
    
    Buyer->>Shop: Place order
    Shop->>OMS: POST /api/orders (webhook)
    activate OMS
    OMS->>OMS: Validate order data
    OMS->>Inv: GET /inventory/check-stock (SKU-123)
    activate Inv
    Inv-->>OMS: {in_stock: true, qty: 10}
    deactivate Inv
    OMS->>OMS: Create pick list
    OMS->>Shipper: POST /shipments (async)
    Shipper-->>OMS: {shipment_id: 456} (async response)
    OMS->>Shop: Webhook: Order fulfilled
    deactivate OMS
    Shop-->>Buyer: Confirmation email + tracking
    
    Note over OMS,Shipper: Exception: If Inventory timeout >5s, escalate to Order Specialist
```

## Quality Gate Criteria
Sequence/Interaction diagrams are COMPLETE when:
- ✓ All system-to-system interactions are documented
- ✓ Each API call has request/response schema, error codes, SLA
- ✓ Exception/error paths are explicit (timeouts, retries, fallbacks)
- ✓ All Phase 1 API requirements are mapped to API specs
- ✓ Dev team can review and confirm they can implement these interactions
- ✓ Security, monitoring, alerting are defined

If any ✗, refine diagrams or escalate to tech lead if interaction is not feasible.
