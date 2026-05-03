---
node_id: NODE_ROOT_CAUSE_ANALYZER
phase: phase_1_initiation
step: 1
babok_kas: ["4"]
babok_tasks: ["4.1 Analyze Current State"]
babok_techniques: ["10.40 Root Cause Analysis"]
---

# Node: Root Cause Analyzer (5 Whys & Fishbone)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_1` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_BACCM_ANALYZER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_ROOT_CAUSE_ANALYZER.json` (validated against `schema/node_contracts.json → NODE_ROOT_CAUSE_ANALYZER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_ROOT_CAUSE_ANALYZER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Applies root cause analysis techniques to move beyond symptoms to underlying drivers. Prevents solving surface problems when root cause lies deeper.

## BABOK Techniques
- **5 Whys:** Iterative questioning to find root cause
- **Fishbone Diagram (Ishikawa):** Categorizes causes by People, Process, Technology, Data, Measurement

## Input Contract
```json
{
  "baccm_analysis": "object (output from NODE_BACCM_ANALYZER)",
  "problem_statement": "string (user's stated problem)",
  "assume_symptom_not_root": "boolean (flag to force deeper analysis)"
}
```

## Processing Rules

1. **5 Whys Execution:**
   - Start with stated problem or capability gap
   - Ask "Why?" for each answer; go 5 levels deep
   - Document each level; stop when you reach a root cause (something actionable/controllable)
   
   Example:
   ```
   Problem: "Returns processing takes 48 hours"
   Why 1: "Manual data entry by Returns team"
   Why 2: "No automated import from E-commerce platform"
   Why 3: "E-commerce API changed 6 months ago; integrations not updated"
   Why 4: "Tech team blocked by competing priorities"
   Why 5: "No visibility into return volume impact on customer satisfaction"
   ROOT: Missing KPI linkage + prioritization process
   ```

2. **Fishbone Categorization:**
   - Sort root causes into 5-6 categories:
     - **People:** Skills gap, organizational structure, staffing
     - **Process:** Workflow inefficiency, lack of standardization, approval delays
     - **Technology:** Legacy system, missing integration, poor tooling
     - **Data:** Quality issues, incomplete information, inaccessible sources
     - **Measurement:** Lack of visibility, undefined metrics, no feedback loop

3. **Validate Against Business Driver:**
   - Does root cause directly explain the capability gap?
   - If not, refine further or escalate for deeper investigation

## Output Format (JSON)
```json
{
  "root_cause_analysis": {
    "five_whys_chain": [
      {
        "level": 1,
        "question": "Why does the stated problem exist?",
        "answer": "string",
        "category": "string (People | Process | Technology | Data | Measurement)"
      },
      {
        "level": 2,
        "question": "Why is that?",
        "answer": "string",
        "category": "string"
      },
      {
        "level": 3,
        "question": "Why is that?",
        "answer": "string",
        "category": "string"
      },
      {
        "level": 4,
        "question": "Why is that?",
        "answer": "string",
        "category": "string"
      },
      {
        "level": 5,
        "question": "Why is that?",
        "answer": "string",
        "category": "string"
      }
    ],
    "root_cause_statement": "string (the deepest, most actionable finding)",
    "root_cause_category": "enum (People | Process | Technology | Data | Measurement)",
    
    "fishbone_categorization": {
      "people_causes": ["array of cause statements"],
      "process_causes": ["array of cause statements"],
      "technology_causes": ["array of cause statements"],
      "data_causes": ["array of cause statements"],
      "measurement_causes": ["array of cause statements"]
    },
    
    "validation_vs_business_driver": {
      "business_driver_from_baccm": "string (retrieved from Step 1)",
      "root_cause_addresses_driver": "boolean",
      "explanation": "string (Does fixing root cause solve the business problem?)"
    }
  },
  "next_action": "PROCEED_TO_STEP_2 | REFINE_ROOT_CAUSE_ANALYSIS",
  "confidence_level": "enum (High | Medium | Low)"
}
```

## Collaboration Note
If root cause analysis reveals multiple root causes across different categories, use this insight to prioritize stakeholder interviews in Step 3. Focus elicitation on each category's owners (tech lead for Technology causes, process owner for Process, etc.).
