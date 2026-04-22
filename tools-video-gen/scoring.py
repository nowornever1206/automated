"""Provider Scoring Engine for Dark Needle Production System.

Multi-dimensional scoring for intelligent tool/provider selection.
Replaces naive "first available" with weighted decision matrix.

7 Dimensions:
  1. task_fit      (0.30) — How well does the tool match the task?
  2. output_quality (0.20) — Expected fidelity
  3. control       (0.15) — Directability (reference image, style transfer, etc.)
  4. reliability   (0.15) — Runtime confidence
  5. cost_efficiency (0.10) — Quality per dollar
  6. latency       (0.05) — Acceptable turnaround
  7. continuity    (0.05) — Fits already-locked decisions
"""

from __future__ import annotations

import re
from dataclasses import dataclass, asdict
from typing import Any


# ── Synonym Clusters ─────────────────────────────────────────────────────────

SYNONYM_CLUSTERS: list[set[str]] = [
    {"cinematic", "film", "movie", "trailer", "dramatic", "epic"},
    {"explainer", "educational", "tutorial", "teaching", "lesson"},
    {"animation", "animated", "motion-graphics", "motion", "kinetic"},
    {"realistic", "photorealistic", "lifelike", "natural"},
    {"stock", "footage", "b-roll", "library"},
    {"avatar", "presenter", "talking-head", "spokesperson"},
    {"voiceover", "narration", "speech", "voice"},
    {"music", "soundtrack", "background-music", "score", "ambient"},
]

_TOKEN_RE = re.compile(r"[a-z0-9][a-z0-9+._-]*")


def _tokenize(text: str) -> list[str]:
    return _TOKEN_RE.findall((text or "").lower())


def _expand_synonyms(words: set[str]) -> set[str]:
    expanded = set(words)
    for cluster in SYNONYM_CLUSTERS:
        if expanded & cluster:
            expanded |= cluster
    return expanded


def _keyword_overlap(a: set[str], b: set[str]) -> float:
    if not a or not b:
        return 0.0
    intersection = len(a & b)
    smaller = min(len(a), len(b))
    return intersection / smaller if smaller > 0 else 0.0


# ── Score Dataclass ──────────────────────────────────────────────────────────

@dataclass
class ProviderScore:
    tool_name: str
    provider: str
    task_fit: float = 0.0
    output_quality: float = 0.0
    control: float = 0.0
    reliability: float = 0.0
    cost_efficiency: float = 0.0
    latency: float = 0.0
    continuity: float = 0.0

    @property
    def weighted_score(self) -> float:
        return (
            self.task_fit * 0.30
            + self.output_quality * 0.20
            + self.control * 0.15
            + self.reliability * 0.15
            + self.cost_efficiency * 0.10
            + self.latency * 0.05
            + self.continuity * 0.05
        )

    def explain(self) -> str:
        dims = [
            ("task_fit", self.task_fit, 0.30),
            ("quality", self.output_quality, 0.20),
            ("control", self.control, 0.15),
            ("reliable", self.reliability, 0.15),
            ("cost", self.cost_efficiency, 0.10),
            ("latency", self.latency, 0.05),
            ("continuity", self.continuity, 0.05),
        ]
        top = sorted(dims, key=lambda x: x[1] * x[2], reverse=True)[:3]
        parts = [f"{self.tool_name} ({self.provider}): {self.weighted_score:.2f}"]
        for name, val, w in top:
            parts.append(f"  {name}={val:.2f} (w={w})")
        return "\n".join(parts)


# ── Scoring Functions ────────────────────────────────────────────────────────

def _compute_task_fit(best_for: set[str], intent: str, style_kw: set[str]) -> float:
    if not best_for:
        return 0.3
    intent_words = _expand_synonyms(set(_tokenize(intent)))
    bf_words = set()
    for desc in best_for:
        bf_words.update(_tokenize(desc))
    bf_words = _expand_synonyms(bf_words)
    i_score = _keyword_overlap(intent_words, bf_words)
    s_score = _keyword_overlap(_expand_synonyms({kw.lower() for kw in style_kw}), bf_words)
    return min(1.0, i_score * 0.7 + s_score * 0.3 + 0.1)


def _compute_control(supports: dict[str, Any]) -> float:
    features = [
        ("controlnet", 2.0), ("reference_image", 1.8), ("style_transfer", 1.5),
        ("inpainting", 1.5), ("img2img", 1.3), ("negative_prompt", 1.0),
        ("custom_size", 0.8), ("aspect_ratio", 0.7), ("seed", 0.5),
    ]
    if not supports:
        return 0.3
    total = sum(w for _, w in features)
    earned = sum(w for f, w in features if supports.get(f))
    return min(1.0, earned / (total * 0.5))


def _compute_cost_eff(cost: float, budget: float | None) -> float:
    if cost <= 0:
        return 1.0
    if budget is not None and budget <= 0:
        return 0.0
    if budget is not None:
        ratio = cost / budget
        return 0.1 if ratio > 0.5 else 0.5 if ratio > 0.2 else 0.8
    return 0.9 if cost < 0.05 else 0.7 if cost < 0.20 else 0.5 if cost < 1.00 else 0.3


def score_provider(tool, context: dict[str, Any]) -> ProviderScore:
    """Score a tool against a task context."""
    info = tool.get_info()
    status = tool.get_status().value
    best_for = set(info.get("best_for", []))
    intent = context.get("intent", "")
    style_kw = set(context.get("style_keywords", []))

    task_fit = _compute_task_fit(best_for, intent, style_kw)

    # Reliability
    q = info.get("quality_score")
    if q is not None:
        reliability = float(q)
    elif status == "available":
        reliability = 0.9
    elif status == "degraded":
        reliability = 0.4
    else:
        reliability = 0.0

    # Quality
    output_quality = float(info.get("quality_score", 0.7))

    # Control
    control = _compute_control(info.get("supports", {}))

    # Cost
    try:
        estimated_cost = tool.estimate_cost(context)
    except Exception:
        estimated_cost = 0.0
    cost_eff = _compute_cost_eff(estimated_cost, context.get("budget_remaining_usd"))

    # Latency
    p50 = info.get("latency_p50_seconds")
    if p50 is not None:
        latency = 1.0 if p50 <= 1 else 0.8 if p50 <= 10 else 0.6 if p50 <= 30 else 0.4
    else:
        rt = info.get("runtime", "api")
        latency = 0.9 if rt in ("local", "local_gpu") else 0.6 if rt == "hybrid" else 0.4

    # Continuity
    locked = set(context.get("locked_providers", []))
    continuity = 0.9 if info.get("provider", "") in locked else 0.5 if not locked else 0.4

    return ProviderScore(
        tool_name=info.get("name", "unknown"),
        provider=info.get("provider", "unknown"),
        task_fit=min(1.0, task_fit),
        output_quality=output_quality,
        control=control,
        reliability=reliability,
        cost_efficiency=cost_eff,
        latency=latency,
        continuity=continuity,
    )


def rank_providers(tools: list, context: dict[str, Any]) -> list[ProviderScore]:
    scores = [score_provider(t, context) for t in tools]
    return sorted(scores, key=lambda s: s.weighted_score, reverse=True)


def format_ranking(rankings: list[ProviderScore], top_n: int = 5) -> str:
    lines = []
    for i, r in enumerate(rankings[:top_n], 1):
        lines.append(
            f"  {i}. {r.tool_name} ({r.provider}) — "
            f"score: {r.weighted_score:.2f} "
            f"[fit={r.task_fit:.1f} quality={r.output_quality:.1f} "
            f"control={r.control:.1f} reliable={r.reliability:.1f} "
            f"cost={r.cost_efficiency:.1f}]"
        )
    return "\n".join(lines)
