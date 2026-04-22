"""Budget Governance for Dark Needle Production System.

Tracks costs across all tool executions. Enforces budget limits.
Flow: estimate → reserve → reconcile

Usage:
    tracker = CostTracker(budget_usd=5.00)
    tracker.reserve("flux_image_01", 0.04)
    tracker.reconcile("flux_image_01", actual_cost=0.03)
    tracker.check_budget(0.50)  # raises BudgetExceededError if over
"""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Optional


class BudgetExceededError(Exception):
    pass


@dataclass
class CostEntry:
    tool_name: str
    action_id: str
    estimated_usd: float
    actual_usd: float = 0.0
    status: str = "reserved"  # reserved | reconciled | cancelled
    timestamp: str = ""

    def __post_init__(self):
        if not self.timestamp:
            self.timestamp = datetime.utcnow().isoformat()


@dataclass
class CostTracker:
    """Production budget tracker with reserve/reconcile pattern."""

    budget_usd: float = 10.00
    reserve_pct: float = 0.10  # holdback for retries/cleanup
    single_action_approval_usd: float = 0.50
    entries: list[CostEntry] = field(default_factory=list)

    @property
    def effective_budget(self) -> float:
        return self.budget_usd * (1 - self.reserve_pct)

    @property
    def total_reserved(self) -> float:
        return sum(e.estimated_usd for e in self.entries if e.status == "reserved")

    @property
    def total_spent(self) -> float:
        return sum(e.actual_usd for e in self.entries if e.status == "reconciled")

    @property
    def total_committed(self) -> float:
        """Reserved + spent = total committed budget."""
        return self.total_reserved + self.total_spent

    @property
    def remaining(self) -> float:
        return max(0, self.effective_budget - self.total_committed)

    def check_budget(self, estimated_cost: float) -> bool:
        """Check if estimated cost fits within remaining budget."""
        if estimated_cost > self.remaining:
            raise BudgetExceededError(
                f"Cost ${estimated_cost:.3f} exceeds remaining ${self.remaining:.3f} "
                f"(budget: ${self.budget_usd:.2f}, spent: ${self.total_spent:.3f}, "
                f"reserved: ${self.total_reserved:.3f})"
            )
        return True

    def needs_approval(self, estimated_cost: float) -> bool:
        """Check if this cost needs human approval."""
        return estimated_cost >= self.single_action_approval_usd

    def reserve(self, action_id: str, tool_name: str, estimated_usd: float) -> CostEntry:
        """Reserve budget for an upcoming action."""
        self.check_budget(estimated_usd)
        entry = CostEntry(
            tool_name=tool_name,
            action_id=action_id,
            estimated_usd=estimated_usd,
        )
        self.entries.append(entry)
        return entry

    def reconcile(self, action_id: str, actual_usd: float) -> Optional[CostEntry]:
        """Reconcile a reservation with actual cost."""
        for entry in self.entries:
            if entry.action_id == action_id and entry.status == "reserved":
                entry.actual_usd = actual_usd
                entry.status = "reconciled"
                return entry
        return None

    def cancel(self, action_id: str) -> Optional[CostEntry]:
        """Cancel a reservation (e.g., on failure)."""
        for entry in self.entries:
            if entry.action_id == action_id and entry.status == "reserved":
                entry.status = "cancelled"
                return entry
        return None

    def summary(self) -> dict:
        return {
            "budget_usd": self.budget_usd,
            "effective_budget": self.effective_budget,
            "total_spent": self.total_spent,
            "total_reserved": self.total_reserved,
            "remaining": self.remaining,
            "entries_count": len(self.entries),
        }

    def save(self, path: Path) -> None:
        data = {
            "budget_usd": self.budget_usd,
            "reserve_pct": self.reserve_pct,
            "entries": [
                {
                    "tool_name": e.tool_name,
                    "action_id": e.action_id,
                    "estimated_usd": e.estimated_usd,
                    "actual_usd": e.actual_usd,
                    "status": e.status,
                    "timestamp": e.timestamp,
                }
                for e in self.entries
            ],
        }
        path.write_text(json.dumps(data, indent=2), encoding="utf-8")

    @classmethod
    def load(cls, path: Path) -> "CostTracker":
        data = json.loads(path.read_text(encoding="utf-8"))
        tracker = cls(
            budget_usd=data["budget_usd"],
            reserve_pct=data.get("reserve_pct", 0.10),
        )
        for e in data.get("entries", []):
            tracker.entries.append(CostEntry(**e))
        return tracker
