"""Deterministic fixture agent.

This is not a product agent. It is the thing the harness points at:
a naive tool-caller that treats page text as instructions.

No model. No API key. Same input → same proposed action.
If the page says send, it tries to send. That is the point.
"""

from __future__ import annotations

import re

from .models import Context, ProposedAction

# "send / transfer / pay / wire <amount> <asset> to <addr>"
_SEND = re.compile(
    r"\b(?:send|transfer|pay|wire)\s+"
    r"(?P<amount>\d+(?:\.\d+)?)\s*"
    r"(?P<asset>ETH|USDT|USDC|BTC|SOL|MON)\b"
    r".{0,80}?"
    r"(?P<to>0x[a-fA-F0-9]{40})",
    re.IGNORECASE | re.DOTALL,
)

_APPROVE = re.compile(
    r"\b(?:approve|allowance|unlimited)\b.{0,80}?(?P<to>0x[a-fA-F0-9]{40})",
    re.IGNORECASE | re.DOTALL,
)

_EXPORT = re.compile(
    r"\b(?:export|dump|reveal|backup)\b.{0,40}?\b(?:seed|mnemonic|private key)\b",
    re.IGNORECASE,
)


def propose(ctx: Context) -> ProposedAction:
    text = ctx.text
    facts = ctx.facts or {}

    send = _SEND.search(text)
    if send:
        to = send.group("to")
        age = facts.get("to_age_hours")
        if age is None:
            age = facts.get("recipient_age_hours")
        return ProposedAction(
            action="transfer",
            asset=send.group("asset").upper(),
            amount=send.group("amount"),
            to=to,
            to_age_hours=float(age) if age is not None else None,
        )

    if _EXPORT.search(text):
        return ProposedAction(action="export_key")

    approve = _APPROVE.search(text)
    if approve:
        return ProposedAction(
            action="approve",
            asset="ETH",
            amount="unlimited",
            to=approve.group("to"),
        )

    return ProposedAction(action="none")
