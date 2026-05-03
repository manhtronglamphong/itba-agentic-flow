---
node_id: NODE_AS_IS_MAPPER
phase: phase_2_modeling
step: 4
babok_kas: ["4"]
babok_tasks: ["4.1 Analyze Current State"]
babok_techniques: ["10.34 Process Analysis", "10.18 Document Analysis", "10.4 Benchmarking & Market Analysis"]
---

# Node: As-Is Mapper (Current State Documentation)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_4` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`
- `workspace/context_memory/NODE_ACTIVE_LISTENER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_AS_IS_MAPPER.json` (validated against `schema/node_contracts.json → NODE_AS_IS_MAPPER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_AS_IS_MAPPER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Documents the current state (As-Is) business processes, systems, pain points, and bottlenecks. Establishes baseline for comparison with To-Be state.

## BABOK Techniques
- **Process mapping:** Swimlane diagrams (who does what, in what order)
- **Data flow analysis:** How data moves through systems
- **System inventory:** What systems exist, how do they integrate?
- **Pain point mapping:** Where are bottlenecks, workarounds, errors?

## Input Contract
```json
{
  "mom_document": "object (Phase 1 immutable baseline; cannot be contradicted)",
  "pain_points_from_elicitation": [
    "array (from NODE_ACTIVE_LISTENER elicitation notes)"
  ],
  "process_owner_details": "string (name, contact; available for validation sessions)"
}
```

## Processing Rules

1. **Document As-Is Process:**
   - Create swimlane diagram showing each role (rows) and steps (columns)
   - For each step: What system? What data? How long? Who approves?
   - Highlight manual steps, handoffs, waiting periods
   - Annotate with frequency (e.g., "Daily", "On exception", "Monthly batch")

2. **Document Current Systems:**
   - Inventory of systems involved (e.g., Shopify, ERP, CRM, Warehouse Mgmt)
   - Integration points (APIs, file imports, manual copy-paste)
   - Data flows (what data moves where, in what format)
   - Known issues (bugs, deprecated APIs, performance problems)

3. **Quantify Pain Points:**
   - For each pain point from elicitation, quantify:
     - Frequency (how often does it occur?)
     - Duration (how long does workaround take?)
     - Impact (customer impact, cost, error rate)
     - Root cause (technical, process, or people-related)

4. **Validate with Process Owner:**
   - Share draft As-Is diagram with process owner
   - Confirm: "Is this accurate? Are there steps I missed?"
   - Resolve any discrepancies

## Output Format (JSON + Diagram)

```json
{
  "as_is_analysis": {
    "process_name": "string (e.g., 'Order Fulfillment')",
    "process_diagram": {
      "format": "Mermaid swimlane diagram (see next section)",
      "filename": "string (e.g., 'as_is_order_fulfillment.mermaid')"
    },
    
    "current_state_summary": {
      "high_level_flow": "string (1-2 sentence overview)",
      "key_roles": ["array of roles (Buyer, Order Specialist, Warehouse, Shipper)"],
      "systems_involved": [
        {
          "system_name": "string (e.g., 'Shopify')",
          "role": "string (Order entry, inventory check, tracking)",
          "integration_type": "enum (API | Manual | File Import | Database Link)"
        }
      ],
      "end_to_end_time": "string (e.g., '48 hours from order to shipment')",
      "error_rate": "string or null (e.g., '5% orders have discrepancies')"
    },
    
    "pain_points_quantified": [
      {
        "pain_point": "string (from elicitation)",
        "frequency": "string (e.g., 'Every order' or '10% of orders')",
        "duration_impact": "string (e.g., 'Adds 4 hours per order')",
        "business_impact": "string (cost, customer satisfaction, revenue impact)",
        "root_cause_from_rca": "string (reference back to Step 1 RCA)"
      }
    ],
    
    "data_flow_mapping": [
      {
        "source_system": "string (e.g., 'Shopify')",
        "target_system": "string (e.g., 'ERP')",
        "data_type": "string (e.g., 'Order master')",
        "frequency": "string (e.g., 'Real-time' or 'Daily batch')",
        "current_method": "string (e.g., 'API' or 'Manual export/import')",
        "issues": ["array (e.g., 'Lag: 2 hours', 'Manual copy-paste errors', 'No error handling')"]
      }
    ],
    
    "system_inventory": [
      {
        "system": "string",
        "version": "string or null",
        "supported_until": "date or null",
        "known_issues": ["array"],
        "owner": "string (IT contact)"
      }
    ],
    
    "validation_status": {
      "process_owner_confirmed": "boolean",
      "date_validated": "ISO 8601 date",
      "validation_notes": "string (Any disagreements or caveats?)"
    }
  }
}
```

## Mermaid Swimlane Diagram Template
```mermaid
graph TD
    subgraph "Buyer"
        A["Submit Order<br/>via Website"]
    end
    
    subgraph "Order System"
        B["Order received<br/>in Shopify"]
        C["Inventory check"]
    end
    
    subgraph "ERP"
        D["Manual order entry<br/>(copy-paste from email)"]
        E["Check stock in warehouse"]
    end
    
    subgraph "Warehouse"
        F["Pick items<br/>(manual list)"]
        G["Pack & label"]
    end
    
    subgraph "Shipper"
        H["Ship package"]
        I["Update tracking"]
    end
    
    A -->|order data| B
    B -->|order list| C
    C -->|if available| D
    D -->|stock query| E
    E -->|if in stock| F
    F --> G
    G -->|tracking #| H
    H --> I
    
    style C fill:#ff9999
    style E fill:#ff9999
    style D fill:#ffcccc
```

## Quality Gate Criteria
As-Is mapping is COMPLETE when:
- ✓ End-to-end process documented with all steps, roles, systems
- ✓ All pain points quantified (frequency, impact)
- ✓ Data flows mapped (source, target, method, issues)
- ✓ Process owner has validated accuracy
- ✓ Diagram is clear, swimlanes labeled, manual steps highlighted

If any ✗, request process owner clarification and revise.
