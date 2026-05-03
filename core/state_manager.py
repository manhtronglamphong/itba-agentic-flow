"""
State Manager
=============
Tracks progress across the 10-step ITBA flow.

Persists to a single JSON file (workspace/state.json) so the flow is
resumable across sessions. The file is the single source of truth for:
    - current_step        (which step is active)
    - completed_steps     (which have passed their gate)
    - immutable_baselines (Phase 1 MOM, Phase 2 models — locked)
    - gate_approvals      (who approved what, when)
    - interruptions       (change requests mid-flow)
"""

from __future__ import annotations

import json
from datetime import datetime, timezone
from enum import Enum
from pathlib import Path
from typing import Any


class StepStatus(str, Enum):
    NOT_STARTED = "not_started"
    IN_PROGRESS = "in_progress"
    COMPLETE = "complete"
    BLOCKED = "blocked"
    SKIPPED = "skipped"


class StateManager:
    """JSON-backed state machine for the 10-step flow."""

    def __init__(self, state_path: Path) -> None:
        self.path = state_path
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self._state = self._load()

    # ---------------------------------------------------------------- lifecycle

    def initialize(
        self,
        request: dict[str, Any],
        request_type: str,
        execution_path: list[str],
        starting_step: str,
    ) -> None:
        self._state = {
            "initialized_at": self._now(),
            "request": request,
            "request_type": request_type,
            "execution_path": execution_path,
            "current_step": starting_step,
            "completed_steps": [],
            "step_history": [],
            "immutable_baselines": {
                "phase_1": None,   # set after Step 3 MOM sign-off
                "phase_2": None,   # set after Step 7 value validation
            },
            "gate_approvals": {},
            "interruptions": [],
        }
        self._save()

    def current_step(self) -> str | None:
        return self._state.get("current_step")

    def execution_path(self) -> list[str]:
        return self._state.get("execution_path", [])

    # ---------------------------------------------------------------- step lifecycle

    def record_step_completion(
        self,
        step_id: int,
        node_id: str,
        output_path: str,
        gate_status: str,
    ) -> None:
        entry = {
            "step_id": step_id,
            "node_id": node_id,
            "output_path": output_path,
            "gate_status": gate_status,
            "completed_at": self._now(),
        }
        self._state["step_history"].append(entry)

        if gate_status == "PASS":
            current = self._state["current_step"]
            if current not in self._state["completed_steps"]:
                self._state["completed_steps"].append(current)
            self._state["current_step"] = self._next_step(current)

        self._maybe_lock_baseline(step_id)
        self._save()

    def record_gate_approval(self, gate_id: str, approver: str, notes: str) -> None:
        self._state["gate_approvals"][gate_id] = {
            "approver": approver,
            "notes": notes,
            "approved_at": self._now(),
        }
        # After approval, advance current_step
        current = self._state["current_step"]
        if current and current not in self._state["completed_steps"]:
            self._state["completed_steps"].append(current)
            self._state["current_step"] = self._next_step(current)
        self._save()

    def mark_interrupted(self, reason: str) -> None:
        self._state["interruptions"].append({
            "reason": reason,
            "at": self._now(),
            "step_when_interrupted": self._state.get("current_step"),
        })
        self._save()

    # ---------------------------------------------------------------- baselines

    def _maybe_lock_baseline(self, step_id: int) -> None:
        """Lock Phase 1 after Step 3 (MOM signed); Phase 2 after Step 7."""
        if step_id == 3 and self._state["immutable_baselines"]["phase_1"] is None:
            self._state["immutable_baselines"]["phase_1"] = {
                "locked_at": self._now(),
                "source": "NODE_MOM_CONFIRMER",
            }
        elif step_id == 7 and self._state["immutable_baselines"]["phase_2"] is None:
            self._state["immutable_baselines"]["phase_2"] = {
                "locked_at": self._now(),
                "source": "NODE_VALUE_VALIDATOR",
            }

    def phase_1_locked(self) -> bool:
        return self._state["immutable_baselines"]["phase_1"] is not None

    def phase_2_locked(self) -> bool:
        return self._state["immutable_baselines"]["phase_2"] is not None

    # ---------------------------------------------------------------- navigation

    def _next_step(self, current: str) -> str | None:
        path = self._state["execution_path"]
        try:
            idx = path.index(current)
            return path[idx + 1] if idx + 1 < len(path) else None
        except ValueError:
            return None

    # ---------------------------------------------------------------- i/o

    def _load(self) -> dict[str, Any]:
        if self.path.exists():
            return json.loads(self.path.read_text(encoding="utf-8"))
        return {}

    def _save(self) -> None:
        self.path.write_text(json.dumps(self._state, indent=2), encoding="utf-8")

    @staticmethod
    def _now() -> str:
        return datetime.now(timezone.utc).isoformat()

    # ---------------------------------------------------------------- introspection

    def snapshot(self) -> dict[str, Any]:
        """Return a read-only copy for dashboards or diagnostics."""
        return json.loads(json.dumps(self._state))
