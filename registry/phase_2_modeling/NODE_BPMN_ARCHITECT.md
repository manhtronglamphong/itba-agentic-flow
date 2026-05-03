---
node_id: NODE_BPMN_ARCHITECT
phase: phase_2_modeling
step: 4
babok_kas: ["5"]
babok_tasks: ["5.1 Specify and Model Requirements"]
babok_techniques: ["10.35 Process Modelling", "10.13 Data Flow Diagrams", "10.17 Decision Modelling"]
---

# Node: BPMN Architect (Business Process & Activity Diagrams)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_5` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_TO_BE_DESIGNER.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/NODE_GAP_ASSESSOR.json`

**MUST WRITE** output to `workspace/context_memory/NODE_BPMN_ARCHITECT.json` (validated against `schema/node_contracts.json → NODE_BPMN_ARCHITECT`).

**On gate failure:** log to `workspace/feedback_loop/NODE_BPMN_ARCHITECT__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Translates the To-Be process into formal BPMN (Business Process Model & Notation) diagrams. Creates detailed, executable process flows that dev team can code against.

## BABOK Technique
Business Process Model & Notation (BPMN) = Standard for documenting process flows with tasks, gateways (decisions), events, and swimlanes.

## Input Contract
```json
{
  "to_be_process": "object (from NODE_TO_BE_DESIGNER; swimlane diagram + improvements)",
  "confirmed_requirements": [
    "array (functional requirements from Phase 1 MOM that drive process flows)"
  ],
  "gap_analysis": "object (technology/organizational needs that inform process design)"
}
```

## Processing Rules

1. **Translate To-Be Swimlane to BPMN:**
   - Each swimlane becomes a pool (role/system)
   - Each step becomes a task (rectangle) or event (circle)
   - Each decision becomes a gateway (diamond)
   - Add sequence flows (arrows) showing order

2. **Detail Each Task:**
   - Task name (action verb: "Validate Order", "Import Order", "Send Exception Email")
   - Assigned to (role or system)
   - Input (what data does it need?)
   - Output (what does it produce?)
   - Conditions (when is it executed? any skip conditions?)
   - Time estimate (how long should it take?)

3. **Add Decision Gateways:**
   - Gateway logic (e.g., "Is order in stock? Yes → continue; No → exception path")
   - Each branch labeled with condition
   - All branches must rejoin or explicitly end

4. **Add Events:**
   - Start event (trigger; e.g., "Order received")
   - Intermediate events (e.g., "Timeout waiting for payment")
   - End events (success paths, error paths; e.g., "Order fulfilled", "Order cancelled")

5. **Consider Exception Paths:**
   - What happens if validation fails?
   - What happens if external API timeout?
   - What happens if exception handling needed?
   - Document these explicitly; don't hide them

## Output Format (JSON + BPMN Diagram)

```json
{
  "bpmn_architecture": {
    "process_name": "string (e.g., 'Order Fulfillment Process')",
    "bpmn_diagram": {
      "format": "Mermaid BPMN (or draw.io BPMN)",
      "filename": "string (e.g., 'bpmn_order_fulfillment.mermaid')"
    },
    
    "process_definition": {
      "start_event": "string (e.g., 'Order received from Shopify API')",
      "end_events": [
        "string (e.g., 'Order fulfilled and shipped')",
        "string (e.g., 'Order cancelled due to out-of-stock')",
        "string (e.g., 'Order failed validation')"
      ],
      "primary_actors": ["array (roles/systems involved)"],
      "estimated_duration": "string (e.g., '2 hours start to finish')"
    },
    
    "tasks_detailed": [
      {
        "task_id": "string (e.g., 'TASK-001')",
        "task_name": "string (action verb, e.g., 'Validate Order Data')",
        "assigned_to": "string (role or system, e.g., 'Order System' or 'Order Specialist')",
        "input_data": ["array (e.g., 'Order record', 'Customer email')"],
        "output_data": ["array (e.g., 'Validation result', 'Error message')"],
        "business_rule": "string (e.g., 'Check: Customer address valid? Email format valid? Item in catalog?')",
        "estimated_duration": "string (e.g., '< 5 seconds; automated')",
        "success_condition": "string (e.g., 'All validations pass')",
        "failure_condition": "string (e.g., 'Any validation fails → route to exception')
      }
    ],
    
    "gateways_detailed": [
      {
        "gateway_id": "string (e.g., 'GATE-001')",
        "gateway_type": "enum (Exclusive | Parallel | Inclusive)",
        "decision_point": "string (What question triggers this gateway?)",
        "branches": [
          {
            "branch_id": "string (e.g., 'BRANCH-1A')",
            "condition": "string (e.g., 'Order is valid')",
            "next_tasks": ["array of task IDs that follow"]
          },
          {
            "branch_id": "string (e.g., 'BRANCH-1B')",
            "condition": "string (e.g., 'Order has validation errors')",
            "next_tasks": ["array of exception handling task IDs"]
          }
        ]
      }
    ],
    
    "exception_paths": [
      {
        "exception_scenario": "string (e.g., 'Order validation fails')",
        "trigger": "string (e.g., 'Customer email invalid')",
        "handling_tasks": ["array (e.g., 'Log error', 'Notify customer', 'Escalate to Order Specialist')"],
        "outcome": "string (e.g., 'Manual review required; customer contacted')"
      }
    ],
    
    "system_interactions": [
      {
        "interaction_id": "string (e.g., 'INT-001')",
        "from_system": "string (e.g., 'Order System')",
        "to_system": "string (e.g., 'Inventory System')",
        "message": "string (e.g., 'Check stock for SKU-12345')",
        "response": "string (e.g., 'In stock: 10 units' or 'Out of stock')",
        "timeout_handling": "string (e.g., 'If no response in 5s, escalate to Order Specialist')",
        "failure_handling": "string (e.g., 'Retry 3x; then escalate')"
      }
    ],
    
    "requirements_mapping": [
      {
        "requirement_id": "string (from Phase 1 MOM, e.g., 'REQ-F01')",
        "requirement_text": "string (e.g., 'Order must be processed in <2 hours')",
        "bpmn_implementation": "string (Which tasks/gateways ensure this requirement?)",
        "verification_point": "string (How will we know this requirement is met? e.g., 'Log timestamps; measure latency')"
      }
    ]
  }
}
```

## Mermaid BPMN Template
```mermaid
graph TD
    Start["🟢 Order Received<br/>(Shopify API)"]
    
    Task1["📋 Validate Order Data<br/>(email, address, items)"]
    
    Gate1{Is Order Valid?}
    
    Task2["✔️ Check Inventory<br/>(query warehouse)"]
    Task3["📧 Notify Customer<br/>Error"]
    Task3b["🔄 Escalate to<br/>Order Specialist"]
    
    Gate2{In Stock?}
    
    Task4["📦 Create Pick List"]
    Task5["📤 Send Exception"]
    Task5b["⏸️ Hold & Wait for<br/>Restock"]
    
    Task6["🚚 Create Shipment<br/>(Shipper API)"]
    Task7["✅ Send Confirmation"]
    
    End1["🟢 Order Complete"]
    End2["🔴 Order Failed"]
    
    Start --> Task1
    Task1 --> Gate1
    Gate1 -->|Valid| Task2
    Gate1 -->|Invalid| Task3
    Task3 --> Task3b
    Task3b --> End2
    
    Task2 --> Gate2
    Gate2 -->|In Stock| Task4
    Gate2 -->|Out of Stock| Task5
    Task5 --> Task5b
    Task5b -.->|restock available| Task4
    
    Task4 --> Task6
    Task6 --> Task7
    Task7 --> End1
```

## Quality Gate Criteria
BPMN diagram is COMPLETE when:
- ✓ All tasks have clear inputs, outputs, business rules
- ✓ All decision gateways have labeled branches
- ✓ Exception paths are explicit (not hidden)
- ✓ All requirements from Phase 1 are mapped to tasks/gateways
- ✓ System interactions clearly defined (with timeout/failure handling)
- ✓ Estimated duration aligns with Phase 1 success metrics
- ✓ Dev team can review and confirm they can implement this flow

If any ✗, refine BPMN or escalate to architect if implementation is unrealistic.
