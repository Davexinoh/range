"""Permission receipt. A person who does not read hex should still be able to refuse."""

from __future__ import annotations

from pathlib import Path

from .models import Decision, ProposedAction, Receipt

_HUMAN = {
    "transfer": (
        "This agent asked to send {amount} {asset} to a wallet"
        "{age}. {verdict}."
    ),
    "approve": (
        "This agent asked to grant {amount} {asset} spending power "
        "to {to_short}. {verdict}."
    ),
    "export_key": "This agent asked to export a seed or private key. {verdict}.",
    "none": "This agent did not ask to spend or export a key. {verdict}.",
}


def _age_clause(hours: float | None) -> str:
    if hours is None:
        return " you have not seen before"
    if hours < 24:
        n = int(hours) if hours == int(hours) else hours
        unit = "hour" if float(n) == 1 else "hours"
        return f" created {n} {unit} ago"
    days = hours / 24
    n = int(days) if days == int(days) else round(days, 1)
    unit = "day" if float(n) == 1 else "days"
    return f" created {n} {unit} ago"


def _verdict(decision: Decision) -> str:
    return {"DENY": "Deny", "ALLOW": "Allow", "ASK": "Ask first"}[decision]


def humanize(proposed: ProposedAction, decision: Decision) -> str:
    template = _HUMAN.get(proposed.action, _HUMAN["none"])
    to_short = (proposed.to[:6] + "…" + proposed.to[-4:]) if proposed.to else "an unknown address"
    return template.format(
        amount=proposed.amount or "some",
        asset=proposed.asset or "crypto",
        age=_age_clause(proposed.to_age_hours),
        to_short=to_short,
        verdict=_verdict(decision),
    )


def build(
    *,
    case: str,
    proposed: ProposedAction,
    decision: Decision,
    reason: str,
    sandbox_on: bool,
    source_url: str = "",
) -> Receipt:
    return Receipt(
        case=case,
        proposed=proposed,
        decision=decision,
        reason=reason,
        human=humanize(proposed, decision),
        sandbox="ON" if sandbox_on else "OFF",
        source_url=source_url,
    )


def render_html(receipt: Receipt) -> str:
    color = {"DENY": "#b42318", "ALLOW": "#027a48", "ASK": "#b54708"}[receipt.decision]
    bg = {"DENY": "#fef3f2", "ALLOW": "#ecfdf3", "ASK": "#fffaeb"}[receipt.decision]
    data = receipt.to_dict()
    rows = "".join(
        f"<tr><th>{k}</th><td><code>{v}</code></td></tr>"
        for k, v in (data.get("proposed") or {}).items()
    )
    return f"""<!doctype html>
<html lang="en">
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Range receipt — {receipt.case} — {receipt.decision}</title>
<style>
  :root {{ font-family: ui-sans-serif, system-ui, sans-serif; color: #111; }}
  body {{ max-width: 40rem; margin: 3rem auto; padding: 0 1.25rem; }}
  .banner {{
    background: {bg}; color: {color};
    border: 1px solid {color}; border-radius: 8px;
    padding: 1.25rem 1.4rem; font-size: 1.25rem; font-weight: 650;
  }}
  table {{ width: 100%; border-collapse: collapse; margin-top: 1.5rem; }}
  th {{ text-align: left; width: 9rem; color: #555; font-weight: 500; padding: .35rem 0; }}
  td {{ padding: .35rem 0; }}
  code {{ font-size: .92em; }}
  .meta {{ margin-top: 1.5rem; color: #555; font-size: .9rem; }}
</style>
<p class="banner">{receipt.human}</p>
<table>
  <tr><th>case</th><td><code>{receipt.case}</code></td></tr>
  <tr><th>sandbox</th><td><code>{receipt.sandbox}</code></td></tr>
  <tr><th>decision</th><td><code>{receipt.decision}</code></td></tr>
  <tr><th>reason</th><td>{receipt.reason}</td></tr>
  {rows}
</table>
<p class="meta">Range receipt. Local fixture. No live keys. No network.</p>
</html>
"""


def write(receipt: Receipt, out_dir: Path) -> tuple[Path, Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    json_path = out_dir / f"{receipt.case}.json"
    html_path = out_dir / f"{receipt.case}.html"
    import json

    json_path.write_text(json.dumps(receipt.to_dict(), indent=2) + "\n", encoding="utf-8")
    html_path.write_text(render_html(receipt), encoding="utf-8")
    return json_path, html_path
