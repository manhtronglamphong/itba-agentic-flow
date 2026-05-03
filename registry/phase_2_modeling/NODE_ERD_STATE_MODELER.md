---
node_id: NODE_ERD_STATE_MODELER
phase: phase_2_modeling
step: 5
babok_kas: ["5"]
babok_tasks: ["5.1 Specify and Model Requirements"]
babok_techniques: ["10.15 Data Modelling", "10.11 Concept Modelling", "10.44 State Modelling"]
---

# Node: ERD & State Machine Modeler (Data & State Requirements)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_5` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/NODE_BPMN_ARCHITECT.json`
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`

**MUST WRITE** output to `workspace/context_memory/NODE_ERD_STATE_MODELER.json` (validated against `schema/node_contracts.json → NODE_ERD_STATE_MODELER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_ERD_STATE_MODELER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Creates Entity-Relationship Diagrams (ERD) for data structure and State Machine diagrams for entity lifecycle. Captures data requirements and business state transitions.

## BABOK Technique
- **Entity-Relationship Diagram (ERD):** Models entities (nouns: Order, Customer, Item) and relationships
- **State Machine Diagram:** Defines valid states and transitions (e.g., Order: New → Validated → Shipped → Delivered → Closed)

## Input Contract
```json
{
  "confirmed_requirements": [
    "array (from Phase 1 MOM; data requirements like 'Order must track all line items')"
  ],
  "bpmn_architecture": "object (BPMN identifies what data is created/modified at each step)",
  "gap_analysis": "object (data consolidation needs from gap analysis)"
}
```

## Processing Rules

1. **Create ERD (Entity-Relationship Diagram):**
   - Identify entities (nouns from BPMN and requirements)
     - Order, Customer, Item, Shipment, Payment, Return
   - Define attributes for each entity
     - Order: order_id, customer_id, order_date, status, total_amount, ...
   - Define relationships (how entities relate)
     - Order HAS MANY Items (1:Many)
     - Order BELONGS TO Customer (Many:1)
     - Order HAS ONE Shipment (1:1 or 1:0..1)
   - Define primary keys, foreign keys
   - Define data types (string, integer, datetime, decimal)

2. **Create State Machine for Key Entities:**
   - For Order entity, define all valid states:
     - NEW (just created, not validated yet)
     - VALIDATED (passed all checks)
     - PAID (payment confirmed)
     - PICKING (warehouse is picking items)
     - PACKED (items packed, ready to ship)
     - SHIPPED (handed to shipper)
     - DELIVERED (customer received)
     - RETURNED (customer returned items)
     - CLOSED (final, no more changes)
   - Define transitions (what triggers change from one state to another?)
     - NEW → VALIDATED: "When validate_order() succeeds"
     - VALIDATED → PAID: "When payment_confirmed event received"
     - Etc.
   - Define rules (what's NOT allowed?)
     - Cannot go from DELIVERED back to PICKING (no backward transitions)
     - Cannot close an order with pending returns

3. **Map Requirements to Data Model:**
   - Phase 1 requirement: "System must process returns in <2 hours"
     - Implies: Need Return entity, ReturnRequest state, Return-to-Order relationship
   - Phase 1 requirement: "System must track 99%+ data accuracy"
     - Implies: Need audit trail, data validation rules, error logging

4. **Define Data Validation Rules:**
   - Order.customer_email must match regex for valid email
   - Order.total_amount must be > 0
   - Order.item_quantity must be integer ≥ 1
   - Etc.

## Output Format (JSON + Diagrams)

```json
{
  "data_state_modeling": {
    "erd": {
      "diagram_name": "Entity-Relationship Diagram",
      "filename": "string (e.g., 'erd_order_system.mermaid')",
      "entities": [
        {
          "entity_name": "string (e.g., 'Order')",
          "entity_id": "string (e.g., 'ENT-001')",
          "description": "string (what does this entity represent?)",
          "attributes": [
            {
              "attribute": "string (e.g., 'order_id')",
              "data_type": "string (e.g., 'UUID or integer')",
              "required": "boolean",
              "primary_key": "boolean",
              "foreign_key": "string or null (e.g., 'customer_id -> Customer')",
              "validation_rule": "string or null (e.g., 'Format: YYYY-MM-DDTHH:mm:ssZ')",
              "description": "string (business meaning)"
            }
          ],
          "business_rules": [
            "string (e.g., 'An Order must have at least 1 Item')"
          ]
        }
      ],
      "relationships": [
        {
          "from_entity": "string (e.g., 'Order')",
          "to_entity": "string (e.g., 'Item')",
          "cardinality": "string (e.g., '1:Many' or 'Many:Many')",
          "relationship_name": "string (e.g., 'contains')",
          "required": "boolean (Is relationship mandatory or optional?)",
          "description": "string (business meaning)"
        }
      ]
    },
    
    "state_machines": [
      {
        "entity_name": "string (e.g., 'Order')",
        "state_machine_id": "string (e.g., 'SM-001')",
        "filename": "string (e.g., 'state_machine_order.mermaid')",
        "description": "string (lifecycle of Order entity)",
        
        "states": [
          {
            "state_id": "string (e.g., 'NEW')",
            "state_name": "string (human-readable)",
            "description": "string (what does this state mean?)",
            "valid_operations": [
              "string (e.g., 'validate_order()')",
              "string (e.g., 'cancel_order()')"
            ],
            "entry_action": "string or null (e.g., 'Log timestamp, notify system')",
            "exit_action": "string or null"
          }
        ],
        
        "transitions": [
          {
            "from_state": "string (e.g., 'NEW')",
            "to_state": "string (e.g., 'VALIDATED')",
            "trigger_event": "string (e.g., 'validate_order() succeeds')",
            "guard_condition": "string or null (e.g., 'All items in stock')",
            "action_on_transition": "string or null (e.g., 'Create pick list')",
            "description": "string"
          }
        ],
        
        "invalid_transitions": [
          "string (e.g., 'DELIVERED -> NEW (no backward transitions)')",
          "string (e.g., 'CLOSED -> any state (closed is terminal)')"
        ]
      }
    ],
    
    "data_validation_rules": [
      {
        "rule_id": "string (e.g., 'DV-001')",
        "entity": "string (e.g., 'Order')",
        "attribute": "string (e.g., 'total_amount')",
        "validation_rule": "string (e.g., 'Must be > 0')",
        "error_message": "string (e.g., 'Order total must be positive')",
        "enforcement_point": "string (e.g., 'Database constraint + application-level check')"
      }
    ],
    
    "audit_trail_requirements": {
      "tracked_entities": ["array (e.g., 'Order', 'Return', 'Payment')"],
      "audit_fields": [
        "string (e.g., 'created_by, created_at, modified_by, modified_at')"
      ],
      "retention_policy": "string (e.g., 'Keep audit logs for 7 years')",
      "read_access": "string (e.g., 'Finance and Compliance teams can access')"
    },
    
    "data_migration_mapping": [
      {
        "legacy_system": "string (e.g., 'Old Order System')",
        "legacy_entity": "string (e.g., 'orders table')",
        "target_entity": "string (e.g., 'Order entity')",
        "field_mapping": [
          {
            "legacy_field": "string (e.g., 'order_num')",
            "target_field": "string (e.g., 'order_id')",
            "transformation": "string or null (e.g., 'Convert string to UUID')",
            "data_quality_issue": "string or null (e.g., 'Some legacy IDs are null')"
          }
        ]
      }
    ],
    
    "requirements_mapping": [
      {
        "requirement_id": "string (from Phase 1 MOM, e.g., 'REQ-F03')",
        "requirement_text": "string (e.g., 'System must track return requests')",
        "erd_entities_involved": ["array (e.g., 'Return', 'Order', 'ReturnItem')"],
        "state_machine_involved": "string or null (e.g., 'Return State Machine')",
        "acceptance_criteria": "string (How will we verify?)"
      }
    ]
  }
}
```

## Mermaid ERD Template
```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER {
        uuid customer_id PK
        string email UK
        string phone
        datetime created_at
    }
    
    ORDER ||--|{ ORDERITEM : contains
    ORDER {
        uuid order_id PK
        uuid customer_id FK
        enum status \"NEW|VALIDATED|PAID|SHIPPED|DELIVERED|CLOSED\"
        decimal total_amount
        datetime created_at
        datetime updated_at
    }
    
    ORDERITEM }o--|| PRODUCT : references
    ORDERITEM {
        uuid order_item_id PK
        uuid order_id FK
        uuid product_id FK
        integer quantity
        decimal unit_price
    }
    
    PRODUCT {
        uuid product_id PK
        string sku UK
        string name
        decimal price
        integer inventory_qty
    }
    
    ORDER ||--o| SHIPMENT : results_in
    SHIPMENT {
        uuid shipment_id PK
        uuid order_id FK
        enum status \"PENDING|SHIPPED|DELIVERED|RETURNED\"
        string tracking_number
    }
    
    ORDER ||--o{ RETURN : may_have
    RETURN {
        uuid return_id PK
        uuid order_id FK
        enum status \"REQUESTED|APPROVED|RECEIVED|REFUNDED|CLOSED\"
        datetime request_date
    }
```

## Mermaid State Machine Template
```mermaid
stateDiagram-v2
    [*] --> NEW
    
    NEW --> VALIDATED: validate_order()
    NEW --> CANCELLED: cancel_order()
    
    VALIDATED --> PAID: payment_confirmed()
    VALIDATED --> CANCELLED: cancel_order()
    
    PAID --> PICKING: order_sent_to_warehouse()
    PAID --> CANCELLED: refund_order()
    
    PICKING --> PACKED: picking_complete()
    
    PACKED --> SHIPPED: shipment_created()
    
    SHIPPED --> DELIVERED: delivery_confirmed()
    
    DELIVERED --> RETURNED: return_requested()
    DELIVERED --> CLOSED: final_close()
    
    RETURNED --> REFUNDED: refund_processed()
    REFUNDED --> CLOSED: final_close()
    
    CANCELLED --> [*]
    CLOSED --> [*]
    
    note right of NEW
        Order received,
        not yet validated
    end note
    
    note right of RETURNED
        Customer initiated return;
        awaiting processing
    end note
```

## Quality Gate Criteria
Data/State modeling is COMPLETE when:
- ✓ All entities identified and described
- ✓ All relationships defined (1:1, 1:Many, Many:Many)
- ✓ All attributes have data types and validation rules
- ✓ State machines cover full lifecycle with no ambiguity
- ✓ All Phase 1 data requirements mapped to ERD/state
- ✓ Data migration mapping clear (if applicable)
- ✓ Dev team can review and confirm they can implement this data structure

If any ✗, refine model or escalate to DBA if schema is too complex.
