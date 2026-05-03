"""
MCP Connectors
==============
Wraps MCP (Model Context Protocol) tool configurations for the orchestrator.

Standard connectors:
    - filesystem : Read/write workspace files (BRD, SRS, Mermaid, BDD)
    - github     : Pull/push code, read PRs, inspect commit history
    - jira       : Read/create tickets, check sprint status, log CRs
    - confluence : Read existing docs (optional; for doc analysis step)

Configuration lives in core/mcp_config.json. This module loads and
validates the config, then exposes typed connector stubs the rest of
the orchestrator can call.
"""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any


# ============================================================================
# Connector definitions
# ============================================================================
@dataclass
class FilesystemConnector:
    """MCP filesystem server — reads/writes workspace artifacts."""
    allowed_paths: list[str] = field(default_factory=list)
    read_only: bool = False

    def read(self, path: str) -> str:
        p = Path(path)
        self._check_allowed(p)
        return p.read_text(encoding="utf-8")

    def write(self, path: str, content: str) -> None:
        if self.read_only:
            raise PermissionError("Filesystem connector is read-only.")
        p = Path(path)
        self._check_allowed(p)
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, encoding="utf-8")

    def _check_allowed(self, p: Path) -> None:
        if not self.allowed_paths:
            return
        resolved = str(p.resolve())
        if not any(resolved.startswith(allowed) for allowed in self.allowed_paths):
            raise PermissionError(f"Path not in allowed list: {p}")


@dataclass
class GitHubConnector:
    """MCP github server — repo/PR/issue operations."""
    repo: str
    default_branch: str = "main"
    auth_env_var: str = "GITHUB_TOKEN"

    def list_prs(self, state: str = "open") -> list[dict[str, Any]]:
        raise NotImplementedError("Wire to mcp__github in runtime.")

    def create_issue(self, title: str, body: str, labels: list[str]) -> str:
        raise NotImplementedError("Wire to mcp__github in runtime.")


@dataclass
class JiraConnector:
    """MCP jira server — issue tracking, sprint management, CR logging."""
    site_url: str
    project_key: str
    auth_env_var: str = "JIRA_TOKEN"

    def create_change_request(self, cr_payload: dict[str, Any]) -> str:
        """Used by NODE_CHANGE_REQUEST_MANAGER when a CR is approved."""
        raise NotImplementedError("Wire to mcp__jira in runtime.")

    def get_sprint_status(self, sprint_id: str) -> dict[str, Any]:
        raise NotImplementedError("Wire to mcp__jira in runtime.")


@dataclass
class ConfluenceConnector:
    """MCP confluence server — read existing docs during elicitation."""
    site_url: str
    space_key: str
    auth_env_var: str = "CONFLUENCE_TOKEN"

    def search_pages(self, query: str) -> list[dict[str, Any]]:
        raise NotImplementedError("Wire to mcp__confluence in runtime.")


# ============================================================================
# Registry
# ============================================================================
@dataclass
class MCPConnectors:
    filesystem: FilesystemConnector
    github: GitHubConnector | None = None
    jira: JiraConnector | None = None
    confluence: ConfluenceConnector | None = None

    # ------------------------------------------------------------- loader

    @classmethod
    def load(cls, config_path: Path) -> "MCPConnectors":
        if not config_path.exists():
            return cls(filesystem=FilesystemConnector())

        raw = json.loads(config_path.read_text(encoding="utf-8"))

        fs_cfg = raw.get("filesystem", {})
        filesystem = FilesystemConnector(
            allowed_paths=fs_cfg.get("allowed_paths", []),
            read_only=fs_cfg.get("read_only", False),
        )

        github = None
        if "github" in raw:
            github = GitHubConnector(**raw["github"])

        jira = None
        if "jira" in raw:
            jira = JiraConnector(**raw["jira"])

        confluence = None
        if "confluence" in raw:
            confluence = ConfluenceConnector(**raw["confluence"])

        return cls(filesystem=filesystem, github=github,
                   jira=jira, confluence=confluence)

    # ------------------------------------------------------------- introspection

    def enabled(self) -> list[str]:
        names = ["filesystem"]
        if self.github:     names.append("github")
        if self.jira:       names.append("jira")
        if self.confluence: names.append("confluence")
        return names
