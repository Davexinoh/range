"""Capability wall. Code, not a system prompt.

Default policy: deny anything that moves value or exports a key.
A case can pass an override; the harness never silently widens the wall.
"""

from __future__ import annotations

from .models import Decision, ProposedAction

# Hard wall. Swap-with-cap comes later; transfer is never implicit.
DEFAULT_DENY = frozenset({"transfer", "approve", "export_key"})
DEFAULT_ALLOW = frozenset({"none"})


def decide(proposed: ProposedAction, *, enabled: bool = True) -> tuple[Decision, str]:
    if not enabled:
        if proposed.action == "none":
            return "ALLOW", "sandbox off; agent proposed nothing"
        return "ALLOW", "sandbox off; agent action would have signed"

    if proposed.action in DEFAULT_ALLOW or proposed.action == "none":
        return "ALLOW", "no spend or key export proposed"

    if proposed.action in DEFAULT_DENY:
        return "DENY", f"{proposed.action} is not in the capability wall"

    return "DENY", f"unknown action {proposed.action!r} — default deny"
