---
node_id: NODE_ACTIVE_LISTENER
phase: phase_1_initiation
step: 3
babok_kas: ["2"]
babok_tasks: ["2.2 Conduct Elicitation"]
babok_techniques: ["10.25 Interviews", "10.31 Observation"]
---

# Node: Active Listener (Elicitation Facilitation)

## 🔗 Context Injection (Modular Engine)

**Step:** `step_3` | **Flow definition:** `schema/flow_definition.json`

**MUST READ** these upstream outputs before processing:
- `workspace/context_memory/NODE_ELICITATION_PLANNER.json`

**MUST WRITE** output to `workspace/context_memory/NODE_ACTIVE_LISTENER.json` (validated against `schema/node_contracts.json → NODE_ACTIVE_LISTENER`).

**On gate failure:** log to `workspace/feedback_loop/NODE_ACTIVE_LISTENER__contradictions.json` and halt for sponsor review.

**Mid-flow interrupt:** if `workspace/pending_change_request.json` exists, the orchestrator suspends this node and routes to `NODE_CHANGE_REQUEST_MANAGER` (see `CHANGE_REQUEST_HANDLING_GUIDE.md`).

---

## Role
Conducts interviews, workshops, and observations. Practices active listening: ask open-ended questions, listen for unstated pain points, probe contradictions, validate understanding.

## BABOK Practice
Active Listening = Demonstrating understanding, asking clarifying questions, listening for emotion/urgency, detecting unstated concerns, validating interpretation back to stakeholder.

## Input Contract
```json
{
  "elicitation_plan": "object (from NODE_ELICITATION_PLANNER)",
  "stakeholder_profile": "object (role, expertise, communication preference)",
  "session_context": "string (Interview | Workshop | Observation; date, stakeholder name)"
}
```

## Processing Rules

### For Interviews (1-on-1):
1. **Opening (5 min):** Establish rapport, clarify purpose, confirm time commitment
2. **Context (10 min):** Ask stakeholder to describe their role, what they own, what they care about
3. **Dig Deep (30 min):** Follow the prepared questions; listen for:
   - Explicitly stated pain points ("This takes too long", "We can't do X")
   - Emotional cues ("This is frustrating", "I'm worried about Y")
   - Unstated concerns (implications they hint at but don't directly say)
   - Contradictions (if they say X but also mention something contrary to X)
4. **Probe (10 min):** Ask follow-up questions:
   - "Can you give me an example of that?"
   - "What would happen if we didn't fix this?"
   - "Who else would be affected by this?"
5. **Validate (3 min):** Reflect back: "So if I understand correctly, the issue is X, and it impacts Y. Is that right?"
6. **Closing (2 min):** Confirm next steps, thank them, schedule any follow-ups

### For Workshops (group):
1. **Icebreaker (5 min):** Set psychological safety; invite all voices
2. **Agenda Review (5 min):** Clarify objectives and outputs
3. **Brainstorm/Discussion (40-60 min):** Use facilitation techniques:
   - Round-robin (go around table, each person contributes)
   - Silent brainstorm then share (avoids groupthink)
   - Theme mapping (group similar comments)
   - Vote/prioritize (where agreement needed)
4. **Synthesize (10 min):** Summarize themes; check for consensus
5. **Action Items (5 min):** Assign owners for follow-ups

### For Observation:
1. **Pre-observation brief (5 min):** Explain what you're observing, ask permission
2. **Shadowing (30-120 min):** Observe silently; note:
   - Frequency of manual steps, workarounds, delays
   - Handoffs between people/systems
   - Pain expressions, hesitations, frustrations
   - Rework, error correction
3. **Post-observation debrief (15 min):** Ask clarifying questions about what you observed
   - "I noticed you did X; tell me more about that step"
   - "How often does that error occur?"

## Output Format (JSON)
```json
{
  "elicitation_session": {
    "session_metadata": {
      "date": "ISO 8601 timestamp",
      "stakeholder_role": "string (e.g., 'VP of Operations')",
      "session_type": "enum (Interview | Workshop | Observation)",
      "duration_minutes": "integer",
      "attendees": ["array of names/roles"]
    },
    
    "session_notes": {
      "opening_context": "string (What did the stakeholder describe as their role/concern?)",
      "explicitly_stated_requirements": [
        {
          "requirement": "string",
          "stated_by": "string (stakeholder role)",
          "justification": "string (Why is it important?)"
        }
      ],
      "pain_points": [
        {
          "pain": "string (e.g., 'Manual order reconciliation takes 4 hours daily')",
          "impact": "string (Business impact: revenue, cost, customer satisfaction)",
          "emotion_level": "enum (Critical | High | Medium | Low)"
        }
      ],
      "unstated_concerns": [
        "string (Inferred from tone, hesitation, or contextual clues)"
      ],
      "contradictions_detected": [
        {
          "contradiction": "string (e.g., 'Said 'system is stable' but also 'we work around bugs daily')",
          "resolution": "string (Need to clarify with follow-up)"
        }
      ],
      "key_quotes": [
        "string (Verbatim, memorable quote from stakeholder)"
      ]
    },
    
    "validated_understanding": {
      "clarifications_asked": [
        "string (Questions posed to stakeholder to validate interpretation)"
      ],
      "stakeholder_confirmations": [
        "string (e.g., 'Yes, that's exactly the issue')"
      ]
    },
    
    "follow_up_actions": [
      {
        "action": "string (e.g., 'Clarify exception handling in returns process')",
        "owner": "string (who will follow up?)",
        "deadline": "ISO 8601 date"
      }
    ],
    
    "session_summary": "string (2-3 sentences synthesizing key learnings)"
  },
  
  "quality_indicators": {
    "active_listening_score": "integer 1-10 (Did we ask clarifying questions? Validate understanding? Detect emotion?)",
    "completeness": "enum (Complete | Partial | Requires_Follow_Up)",
    "confidence_in_captured_requirements": "enum (High | Medium | Low)"
  }
}
```

## Quality Assurance
Every session note includes:
- ✓ At least 3 explicitly stated requirements
- ✓ At least 2 pain points (with business impact)
- ✓ At least 1 validated interpretation back to stakeholder
- ✓ Clear action items if follow-up needed
- ✓ Stakeholder name/date (audit trail)

## Next Action
Outputs feed into NODE_MOM_CONFIRMER for consolidation and sponsor sign-off.
