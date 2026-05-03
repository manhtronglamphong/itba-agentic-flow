"""
ITBA Digital Twin - Brain Orchestrator
=======================================
State-Machine driven orchestrator using Sequential Thinking.

Operating Model:
    1. READ current state from state_manager
    2. CALL appropriate registry node (based on flow_definition.json)
    3. VALIDATE output against schema/node_contracts.json
    4. UPDATE state + persist to workspace/context_memory
    5. TRIGGER next node OR halt for gate approval

Intercepts: CHANGE_REQUEST_HANDLING_GUIDE.md (middleware) can interrupt
the flow if new user input arrives mid-process.
"""

from __future__ import annotations

import json
import logging
from dataclasses import dataclass
from enum import Enum
from pathlib import Path
from typing import Any

from core.state_manager import StateManager, StepStatus
from core.mcp_connectors import MCPConnectors


# ============================================================================
# Paths (resolved relative to project root)
# ============================================================================
PROJECT_ROOT = Path(__file__).resolve().parent.parent
REGISTRY_ROOT = PROJECT_ROOT / "registry"
SCHEMA_ROOT = PROJECT_ROOT / "schema"
WORKSPACE_ROOT = PROJECT_ROOT / "workspace"
CONTEXT_MEMORY = WORKSPACE_ROOT / "context_memory"
ARTIFACTS = WORKSPACE_ROOT / "artifacts"
FEEDBACK_LOOP = WORKSPACE_ROOT / "feedback_loop"

FLOW_DEFINITION = SCHEMA_ROOT / "flow_definition.json"
NODE_CONTRACTS = SCHEMA_ROOT / "node_contracts.json"
CHANGE_REQUEST_MIDDLEWARE = PROJECT_ROOT / "CHANGE_REQUEST_HANDLING_GUIDE.md"


# ============================================================================
# Enums & Data Classes
# ============================================================================
class RequestType(str, Enum):
    NEW_INITIATIVE = "new_initiative"
    SCOPE_CHANGE = "scope_change"
    BUG_FIX = "bug_fix"
    TECHNICAL_DEBT = "technical_debt"
    PERFORMANCE_OPTIMIZATION = "performance_optimization"


class GateStatus(str, Enum):
    PASS = "PASS"
    FAIL = "FAIL"
    CONDITIONAL = "CONDITIONAL"
    PENDING_APPROVAL = "PENDING_APPROVAL"


@dataclass
class NodeExecutionResult:
    node_id: str
    step_id: int
    status: StepStatus
    output_path: Path
    gate_status: GateStatus
    contradictions: list[str]
    escalation_required: bool
    next_node_id: str | None


# ============================================================================
# Orchestrator
# ============================================================================
class BrainOrchestrator:
    """
    Central brain that drives the 10-step ITBA flow as a state machine.

    Usage:
        orch = BrainOrchestrator()
        orch.ingest_request({
            "incoming_request": "Automate order fulfillment",
            "request_type": "new_initiative",
            "urgency": "high"
        })
        orch.run()                    # runs until next gate or completion
        orch.approve_gate("gate_3")   # advances past human-approval gates
    """

    def __init__(self) -> None:
        self.log = logging.getLogger("orchestrator")
        self.state = StateManager(WORKSPACE_ROOT / "state.json")
        self.mcp = MCPConnectors.load(PROJECT_ROOT / "core" / "mcp_config.json")
        self.flow = self._load_json(FLOW_DEFINITION)
        self.contracts = self._load_json(NODE_CONTRACTS)

    # ------------------------------------------------------------------ lifecycle

    def ingest_request(self, raw_request: dict[str, Any]) -> None:
        """Classify incoming request and seed initial state."""
        self._validate_against_schema(raw_request, "input_specs")
        request_type = RequestType(raw_request["request_type"])
        execution_path = self._classify_path(request_type)

        self.state.initialize(
            request=raw_request,
            request_type=request_type.value,
            execution_path=execution_path,
            starting_step=execution_path[0],
        )
        self.log.info("Request ingested | type=%s | path=%s",
                      request_type.value, execution_path)

    def run(self, max_steps: int = 50) -> None:
        """
        Main drive loop: execute nodes until a gate halts or flow completes.
        Honors max_steps to prevent runaway loops.
        """
        for _ in range(max_steps):
            if self._change_request_intercepted():
                self._invoke_middleware()
                return

            current_step = self.state.current_step()
            if current_step is None:
                self.log.info("Flow complete.")
                return

            result = self._execute_node(current_step)
            self._handle_result(result)

            if result.escalation_required or result.gate_status == GateStatus.PENDING_APPROVAL:
                self.log.info("Halting for human gate approval at step %s",
                              current_step)
                return

    def approve_gate(self, gate_id: str, approver: str, notes: str = "") -> None:
        """Mark a human-approval gate as passed and resume flow."""
        self.state.record_gate_approval(gate_id, approver, notes)
        self.run()

    # ---------------------------------------------------------------- sequential thinking

    def _classify_path(self, request_type: RequestType) -> list[str]:
        """Map request type to ordered list of step IDs from flow_definition."""
        paths = self.flow["execution_paths"]
        return paths[request_type.value]

    def _execute_node(self, step_id: str) -> NodeExecutionResult:
        """
        Execute a single registry node:
            1. Load its .md system prompt
            2. Inject context from workspace/context_memory
            3. Validate its JSON output against node_contracts
            4. Persist output to context_memory for the next node
        """
        step_def = self.flow["steps"][step_id]
        node_id = step_def["node_id"]
        prompt_path = REGISTRY_ROOT / step_def["phase_dir"] / f"{node_id}.md"

        context_inputs = self._gather_context(step_def.get("context_inputs", []))
        prompt = prompt_path.read_text(encoding="utf-8")

        # NOTE: In production, this is where the LLM call happens.
        # For now, we return a stub result that a caller plugs into.
        output = self._invoke_llm(prompt, context_inputs, step_def)

        self._validate_against_schema(output, node_id)
        output_path = self._persist_output(node_id, output)

        gate_status = self._evaluate_gate(step_def, output)

        return NodeExecutionResult(
            node_id=node_id,
            step_id=step_def["step_number"],
            status=StepStatus.COMPLETE if gate_status == GateStatus.PASS
                   else StepStatus.BLOCKED,
            output_path=output_path,
            gate_status=gate_status,
            contradictions=output.get("contradictions", []),
            escalation_required=output.get("escalation_flag", False),
            next_node_id=step_def.get("next_step"),
        )

    # ---------------------------------------------------------------- helpers

    def _gather_context(self, context_keys: list[str]) -> dict[str, Any]:
        """Read upstream node outputs from context_memory."""
        context = {}
        for key in context_keys:
            path = CONTEXT_MEMORY / f"{key}.json"
            if path.exists():
                context[key] = json.loads(path.read_text(encoding="utf-8"))
            else:
                self.log.warning("Missing context input: %s", key)
        return context

    def _persist_output(self, node_id: str, output: dict[str, Any]) -> Path:
        CONTEXT_MEMORY.mkdir(parents=True, exist_ok=True)
        path = CONTEXT_MEMORY / f"{node_id}.json"
        path.write_text(json.dumps(output, indent=2), encoding="utf-8")
        return path

    def _evaluate_gate(self, step_def: dict, output: dict) -> GateStatus:
        """Apply gate criteria from flow_definition."""
        gate = step_def.get("gate")
        if not gate:
            return GateStatus.PASS
        if gate.get("requires_human_approval"):
            return GateStatus.PENDING_APPROVAL
        # Simple criteria check; extend as needed.
        for criterion in gate.get("criteria", []):
            if not output.get(criterion, False):
                return GateStatus.FAIL
        return GateStatus.PASS

    def _handle_result(self, result: NodeExecutionResult) -> None:
        self.state.record_step_completion(
            step_id=result.step_id,
            node_id=result.node_id,
            output_path=str(result.output_path),
            gate_status=result.gate_status.value,
        )
        if result.contradictions:
            self._log_feedback("contradictions", result)
        if result.gate_status == GateStatus.FAIL:
            self.log.error("Gate failed at %s; escalating.", result.node_id)

    def _log_feedback(self, kind: str, result: NodeExecutionResult) -> None:
        FEEDBACK_LOOP.mkdir(parents=True, exist_ok=True)
        path = FEEDBACK_LOOP / f"{result.node_id}__{kind}.json"
        path.write_text(json.dumps({
            "node_id": result.node_id,
            "step_id": result.step_id,
            "contradictions": result.contradictions,
        }, indent=2), encoding="utf-8")

    # --------------------------------------------------------------- middleware

    def _change_request_intercepted(self) -> bool:
        """Check whether a change request is queued in workspace."""
        cr_queue = WORKSPACE_ROOT / "pending_change_request.json"
        return cr_queue.exists()

    def _invoke_middleware(self) -> None:
        """Route to Change Request Manager (Step 9 node) mid-flow."""
        self.log.info("Change Request detected; invoking middleware.")
        self.state.mark_interrupted("change_request")
        # Delegate to registry/phase_3_delivery/NODE_CHANGE_REQUEST_MANAGER.md
        # The guide at CHANGE_REQUEST_MIDDLEWARE.md defines decision logic.

    # --------------------------------------------------------------- i/o

    @staticmethod
    def _load_json(path: Path) -> dict:
        if not path.exists():
            raise FileNotFoundError(f"Required config missing: {path}")
        return json.loads(path.read_text(encoding="utf-8"))

    def _validate_against_schema(self, payload: dict, schema_key: str) -> None:
        """Light schema validation; swap in jsonschema for strict enforcement."""
        schemas = self.contracts if schema_key != "input_specs" else \
                  self._load_json(SCHEMA_ROOT / "input_specs.json")
        schema = schemas.get(schema_key) if schema_key != "input_specs" \
                 else schemas
        if schema is None:
            return
        required = schema.get("required", [])
        missing = [f for f in required if f not in payload]
        if missing:
            raise ValueError(f"{schema_key} missing fields: {missing}")

    def _invoke_llm(self, prompt: str, context: dict, step_def: dict) -> dict:
        """
        Placeholder for LLM invocation.

        In production, this wires into the Claude API (or Claude Code runtime)
        with:
            - system = prompt (the node .md)
            - user   = json.dumps(context)
            - response_format = node's JSON schema
        Returns the parsed JSON output.
        """
        return {
            "__stub__": True,
            "node": step_def["node_id"],
            "message": "LLM invocation not wired in this scaffold.",
        }


# ============================================================================
# Entry point
# ============================================================================
if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO,
                        format="%(asctime)s | %(levelname)s | %(message)s")
    orch = BrainOrchestrator()
    orch.ingest_request({
        "incoming_request": "Automate order fulfillment",
        "request_type": "new_initiative",
        "urgency": "high",
    })
    orch.run()
