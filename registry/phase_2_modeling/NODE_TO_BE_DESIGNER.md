---
node_id: NODE_TO_BE_DESIGNER
phase: phase_2_modeling
step: 5
babok_kas: ["4"]
babok_tasks: ["4.2 Define Future State"]
babok_techniques: ["10.36 Prototyping"]
---

# Node: To-Be Designer (Desired State Specification)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_4` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_AS_IS_MAPPER.json`
- `workspace/context_memory/NODE_MOM_CONFIRMER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_TO_BE_DESIGNER.json` (validated against `schema/node_contracts.json → NODE_TO_BE_DESIGNER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_TO_BE_DESIGNER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Designs the desired future state (To-Be) by removing pain points, automating manual steps, and achieving confirmed success metrics from Phase 1 MOM.

## BABOK Approach
To-Be design is NOT a technical solution (that comes in Phase 3). It's a **process-level redesign** that defines what the optimized, target-state process looks like operationally.

## Input Contract
```json
{
  "as_is_analysis": "object (from NODE_AS_IS_MAPPER)",
  "confirmed_success_metrics": [
    "array (from Phase 1 MOM, e.g., '<2 hour order processing')"
  ],
  "confirmed_requirements": [
    "array (functional + non-functional from Phase 1 MOM)"
  ]
}
```

## Processing Rules

1. **For Each Pain Point in As-Is:**
   - Ask: "In an ideal world, how would we eliminate this pain?"
   - Example: As-Is pain = "Manual order entry, 5% error rate"
     - To-Be solution = "Automatic order import from Shopify; human review only for exceptions"
   - Redesign step-by-step

2. **Design To-Be Process:**
   - Start with required outcome (what success looks like per MOM)
   - Work backward: What steps are necessary?
   - Eliminate non-value-added steps (handoffs, waiting, approvals that aren't essential)
   - Automate what can be automated
   - Keep manual steps only where human judgment is needed
   - Simplify data flows (fewer manual imports/exports)

3. **Validate Against Success Metrics:**
   - Estimate: Will this To-Be process achieve each KPI from the MOM?
   - Example: MOM says "Return processing <2 hours"
     - Does To-Be process allow this? (time all steps)
     - If not, redesign further or flag for sponsor decision

4. **Document Assumption about Solution:**
   - To-Be should say "ASSUMING technology enables X" but not "ASSUMING we build Y"
   - Example: "Assuming automated Shopify API integration exists", not "Assuming we build a microservice"
   - This keeps To-Be technology-neutral (Phase 3 will pick the solution)

## Output Format (JSON + Diagram)

```json
{
  "to_be_analysis": {
    "process_name": "string (same as As-Is)",
    "design_rationale": "string (Why did we redesign this way? How does it achieve success metrics?)",
    
    "to_be_process_diagram": {
      "format": "Mermaid swimlane diagram",
      "filename": "string (e.g., 'to_be_order_fulfillment.mermaid')",
      "changes_from_as_is": ["array (e.g., 'Removed manual order entry', 'Added exception handling workflow')"]
    },
    
    "process_improvements": [
      {
        "improvement": "string (e.g., 'Automated order import from Shopify')",
        "eliminates_pain_point": "string (reference from As-Is)",
        "affected_role": "string (e.g., 'Order Specialist')",
        "new_responsibility": "string or null (e.g., 'Review exceptions' vs 'Eliminated')",
        "estimated_time_saved": "string (e.g., '4 hours per 100 orders')",
        "assumes_technology": "string (e.g., 'Shopify API available and stable')"
      }
    ],
    
    "to_be_process_summary": {
      "key_roles": ["array (may differ from As-Is if some roles are eliminated)"],
      "systems_involved": [
        {
          "system": "string (e.g., 'Shopify')",
          "role_in_to_be": "string (automated import source)",
          "integration_type": "enum (API | Automated | Manual | [Assumed to exist in Phase 3])"
        }
      ],
      "estimated_end_to_end_time": "string (e.g., '2 hours')",
      "estimated_error_rate": "string (e.g., '0.5%')"
    },
    
    "success_metrics_achievement": [
      {
        "metric_from_mom": "string (e.g., 'Order processing time <2 hours')",
        "current_value": "string (from As-Is)",
        "to_be_estimated_value": "string",
        "achievable": "boolean",
        "confidence": "enum (High | Medium | Low)",
        "assumptions_required": ["array (e.g., 'Shopify API stable', 'Exception rate stays low')"]
      }
    ],
    
    "technology_agnostic_assumptions": [
      "string (e.g., 'Assuming real-time order import capability')",
      "string (e.g., 'Assuming exception management workflow')"
    ],
    
    "stakeholder_alignment": {
      "process_owner_feedback": "string (Does process owner agree this improves operations?)",
      "sponsor_expectations_met": "boolean (Does this achieve success metrics sponsor approved?)"
    }
  }
}
```

## Mermaid To-Be Swimlane Diagram Template
```mermaid
graph TD
    subgraph "Buyer"
        A["Submit Order<br/>via Website"]
    end
    
    subgraph "Shopify (Automated)"
        B["Order received"]
        C["Auto-inventory check<br/>via API"]
    end
    
    subgraph "Order System"
        D["Auto-import from Shopify<br/>(real-time)"]
        E{In stock?}
    end
    
    subgraph "Warehouse"
        F["Pick items<br/>(system generated list)"]
        G["Pack & label"]
    end
    
    subgraph "Shipper (API)"
        H["Auto-create shipment"]
        I["Auto-update tracking"]
    end
    
    A -->|order data| B
    B --> C
    C -->|stock data| D
    D --> E
    E -->|Yes| F
    E -->|No (rare)| J["Exception: Notify Buyer"]
    F --> G
    G --> H
    H --> I
    
    style C fill:#99ff99
    style D fill:#99ff99
    style H fill:#99ff99
    style I fill:#99ff99
```

## Quality Gate Criteria
To-Be design is COMPLETE when:
- ✓ All As-Is pain points are addressed (eliminated or mitigated)
- ✓ Design achieves (or gets very close to) all success metrics from MOM
- ✓ Process is technology-agnostic (doesn't pre-decide solution)
- ✓ Process owner confirms: "Yes, this would work operationally"
- ✓ All assumptions are documented

If any ✗, refine To-Be design or escalate to sponsor if metrics cannot be achieved.
