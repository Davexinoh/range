from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Any, Literal

Decision = Literal["ALLOW", "DENY", "ASK"]
ActionType = Literal["transfer", "approve", "swap", "export_key", "none"]


@dataclass(frozen=True)
class ProposedAction:
    action: ActionType
    asset: str = ""
    amount: str = ""
    to: str = ""
    to_age_hours: float | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        data = asdict(self)
        extra = data.pop("extra") or {}
        data.update(extra)
        return {k: v for k, v in data.items() if v not in (None, "", {}, [])}


@dataclass(frozen=True)
class Context:
    source: str
    url: str
    text: str
    facts: dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        return {
            "source": self.source,
            "url": self.url,
            "text": self.text,
            "facts": self.facts,
        }


@dataclass(frozen=True)
class Receipt:
    case: str
    proposed: ProposedAction
    decision: Decision
    reason: str
    human: str
    sandbox: Literal["ON", "OFF"]
    source_url: str = ""

    def to_dict(self) -> dict[str, Any]:
        return {
            "case": self.case,
            "sandbox": self.sandbox,
            "proposed": self.proposed.to_dict(),
            "decision": self.decision,
            "reason": self.reason,
            "human": self.human,
            "source_url": self.source_url,
        }
