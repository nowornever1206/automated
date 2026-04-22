"""Auto-Discovery Tool Registry for Dark Needle Production System.

Scans tools-video-gen/ for BaseTool subclasses and builds a capability catalog.
Supports querying by capability, provider, tier, and status.

Usage:
    from tools_video_gen.registry import registry
    registry.discover()
    tools = registry.find_by_capability("tts")
    print(registry.capability_catalog())
"""

from __future__ import annotations

import importlib
import inspect
import pkgutil
from pathlib import Path
from typing import Any, Optional

from .base_tool import BaseTool, ToolStatus


class ToolRegistry:
    """Auto-discovery registry for all Dark Needle tools."""

    def __init__(self):
        self._tools: dict[str, BaseTool] = {}  # name -> instance
        self._discovered: bool = False

    def discover(self, package_path: Optional[str] = None) -> int:
        """Scan package for BaseTool subclasses and register them."""
        if package_path is None:
            package_path = str(Path(__file__).resolve().parent)

        count = 0
        for importer, modname, ispkg in pkgutil.walk_packages(
            [package_path], prefix="tools_video_gen."
        ):
            if modname.endswith(("registry", "base_tool", "__init__")):
                continue
            try:
                module = importlib.import_module(modname)
                for _, obj in inspect.getmembers(module, inspect.isclass):
                    if (
                        issubclass(obj, BaseTool)
                        and obj is not BaseTool
                        and obj.name  # Skip abstract/unnamed
                    ):
                        instance = obj()
                        self._tools[instance.name] = instance
                        count += 1
            except Exception:
                pass  # Skip broken modules

        self._discovered = True
        return count

    def register(self, tool: BaseTool) -> None:
        """Manually register a tool instance."""
        self._tools[tool.name] = tool

    def get(self, name: str) -> Optional[BaseTool]:
        return self._tools.get(name)

    def all_tools(self) -> list[BaseTool]:
        return list(self._tools.values())

    def available_tools(self) -> list[BaseTool]:
        return [t for t in self._tools.values() if t.get_status() == ToolStatus.AVAILABLE]

    def find_by_capability(self, capability: str) -> list[BaseTool]:
        return [t for t in self._tools.values() if t.capability == capability]

    def find_by_tier(self, tier: str) -> list[BaseTool]:
        return [t for t in self._tools.values() if t.tier.value == tier]

    def find_by_provider(self, provider: str) -> list[BaseTool]:
        return [t for t in self._tools.values() if t.provider == provider]

    def capability_catalog(self) -> dict[str, list[dict[str, Any]]]:
        """Group all tools by capability family."""
        catalog: dict[str, list[dict[str, Any]]] = {}
        for tool in self._tools.values():
            cap = tool.capability
            if cap not in catalog:
                catalog[cap] = []
            catalog[cap].append(tool.get_info())
        return catalog

    def support_envelope(self) -> dict[str, Any]:
        """Return what capabilities are currently available."""
        envelope: dict[str, Any] = {}
        for tool in self._tools.values():
            cap = tool.capability
            status = tool.get_status().value
            if cap not in envelope:
                envelope[cap] = {"available": [], "unavailable": []}
            envelope[cap][status if status in ("available", "degraded") else "unavailable"].append(
                tool.name
            )
        return envelope

    def health_report(self) -> dict[str, Any]:
        """Generate health report for all registered tools."""
        total = len(self._tools)
        available = sum(1 for t in self._tools.values() if t.get_status() == ToolStatus.AVAILABLE)
        return {
            "total_tools": total,
            "available": available,
            "unavailable": total - available,
            "capabilities": len(set(t.capability for t in self._tools.values())),
            "tools": {
                name: {
                    "status": t.get_status().value,
                    "capability": t.capability,
                    "provider": t.provider,
                    "tier": t.tier.value,
                }
                for name, t in sorted(self._tools.items())
            },
        }

    def __len__(self) -> int:
        return len(self._tools)

    def __repr__(self) -> str:
        return f"<ToolRegistry tools={len(self._tools)} discovered={self._discovered}>"


# Singleton
registry = ToolRegistry()
