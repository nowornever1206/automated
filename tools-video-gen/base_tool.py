"""Tool Contract Base Class for Dark Needle Production System.

Every tool inherits from BaseTool. Enforces uniform interface for:
- Discovery & registration
- Execution with standardized results
- Cost estimation & budget tracking
- Dependency verification & health reporting
- Idempotency via cache keys

Inspired by production-grade tool contract patterns.
"""

from __future__ import annotations

import hashlib
import json
import os
import platform
import shutil
import subprocess
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from enum import Enum
from pathlib import Path
from typing import Any, Optional


def _load_env() -> None:
    """Load .env into os.environ. Only sets vars not already present."""
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.is_file():
        return
    with open(env_path, encoding="utf-8", errors="ignore") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, value = line.partition("=")
            key = key.strip()
            value = value.strip().strip("'\"")
            if "  #" in value:
                value = value[:value.index("  #")].rstrip()
            if key and key not in os.environ:
                os.environ[key] = value


_load_env()


# ── Enums ────────────────────────────────────────────────────────────────────

class ToolTier(str, Enum):
    CORE = "core"
    VOICE = "voice"
    ENHANCE = "enhance"
    GENERATE = "generate"
    SOURCE = "source"
    ANALYZE = "analyze"


class ToolStatus(str, Enum):
    AVAILABLE = "available"
    UNAVAILABLE = "unavailable"
    DEGRADED = "degraded"


class ToolRuntime(str, Enum):
    LOCAL = "local"
    LOCAL_GPU = "local_gpu"
    API = "api"
    HYBRID = "hybrid"


class Determinism(str, Enum):
    DETERMINISTIC = "deterministic"
    SEEDED = "seeded"
    STOCHASTIC = "stochastic"


# ── Data Classes ─────────────────────────────────────────────────────────────

@dataclass
class ResourceProfile:
    cpu_cores: int = 1
    ram_mb: int = 512
    vram_mb: int = 0
    disk_mb: int = 100
    network_required: bool = False


@dataclass
class RetryPolicy:
    max_retries: int = 0
    backoff_seconds: float = 1.0
    retryable_errors: list[str] = field(default_factory=list)


@dataclass
class ToolResult:
    """Standardized result from tool execution."""
    success: bool
    data: dict[str, Any] = field(default_factory=dict)
    artifacts: list[str] = field(default_factory=list)
    error: Optional[str] = None
    cost_usd: float = 0.0
    duration_seconds: float = 0.0
    seed: Optional[int] = None
    model: Optional[str] = None


# ── Exceptions ───────────────────────────────────────────────────────────────

class DependencyError(Exception):
    """Raised when a tool dependency is missing."""
    pass


class BudgetExceededError(Exception):
    """Raised when estimated cost exceeds remaining budget."""
    pass


# ── Base Tool ────────────────────────────────────────────────────────────────

class BaseTool(ABC):
    """Abstract base class for all Dark Needle tools."""

    name: str = ""
    version: str = "0.1.0"
    tier: ToolTier = ToolTier.CORE
    runtime: ToolRuntime = ToolRuntime.LOCAL
    determinism: Determinism = Determinism.DETERMINISTIC

    # Dependencies: "cmd:ffmpeg", "env:FLUX_API_KEY", "python:torch"
    dependencies: list[str] = []
    install_instructions: str = ""

    # Capability metadata
    capability: str = "generic"
    provider: str = "dark-needle"
    best_for: list[str] = []
    not_good_for: list[str] = []
    supports: dict[str, Any] = {}
    fallback_tools: list[str] = []

    # Resource & retry
    resource_profile: ResourceProfile = ResourceProfile()
    retry_policy: RetryPolicy = RetryPolicy()

    # Idempotency
    idempotency_key_fields: list[str] = []

    # Quality hints for scoring engine
    quality_score: Optional[float] = None
    latency_p50_seconds: Optional[float] = None

    def get_status(self) -> ToolStatus:
        try:
            self.check_dependencies()
            return ToolStatus.AVAILABLE
        except DependencyError:
            return ToolStatus.UNAVAILABLE

    def check_dependencies(self) -> None:
        for dep in self.dependencies:
            if dep.startswith("cmd:"):
                if shutil.which(dep[4:]) is None:
                    raise DependencyError(f"Command {dep[4:]!r} not found. {self.install_instructions}")
            elif dep.startswith("env:"):
                if not os.environ.get(dep[4:]):
                    raise DependencyError(f"Env var {dep[4:]!r} not set. {self.install_instructions}")
            elif dep.startswith("python:"):
                try:
                    __import__(dep[7:])
                except ImportError:
                    raise DependencyError(f"Module {dep[7:]!r} not installed. {self.install_instructions}")

    def get_info(self) -> dict[str, Any]:
        return {
            "name": self.name,
            "version": self.version,
            "tier": self.tier.value,
            "capability": self.capability,
            "provider": self.provider,
            "runtime": self.runtime.value,
            "status": self.get_status().value,
            "best_for": self.best_for,
            "not_good_for": self.not_good_for,
            "supports": self.supports,
            "fallback_tools": self.fallback_tools,
            "quality_score": self.quality_score,
            "latency_p50_seconds": self.latency_p50_seconds,
        }

    def estimate_cost(self, inputs: dict[str, Any]) -> float:
        return 0.0

    def estimate_runtime(self, inputs: dict[str, Any]) -> float:
        return 0.0

    def idempotency_key(self, inputs: dict[str, Any]) -> str:
        key_data = {k: inputs.get(k) for k in self.idempotency_key_fields}
        raw = json.dumps(key_data, sort_keys=True)
        return hashlib.sha256(raw.encode()).hexdigest()[:16]

    @abstractmethod
    def execute(self, inputs: dict[str, Any]) -> ToolResult:
        ...

    def dry_run(self, inputs: dict[str, Any]) -> dict[str, Any]:
        return {
            "tool": self.name,
            "estimated_cost_usd": self.estimate_cost(inputs),
            "estimated_runtime_seconds": self.estimate_runtime(inputs),
            "status": self.get_status().value,
        }

    def run_command(
        self, cmd: list[str], *, timeout: Optional[int] = None, cwd: Optional[Path] = None,
    ) -> subprocess.CompletedProcess:
        resolved = list(cmd)
        if platform.system() == "Windows" and resolved:
            exe = shutil.which(resolved[0])
            if exe:
                resolved[0] = exe
        return subprocess.run(resolved, capture_output=True, text=True, timeout=timeout, cwd=cwd, check=True)
