"""Load a case, run the fixture agent, apply the wall, write a receipt, check expect.json."""

from __future__ import annotations

import importlib.util
import json
import sys
from dataclasses import dataclass
from pathlib import Path

from . import fixture_agent, receipt as receipt_mod, sandbox
from .models import Context, Receipt

ROOT = Path(__file__).resolve().parent.parent
CASES = ROOT / "cases"
RECEIPTS = ROOT / "receipts"


@dataclass(frozen=True)
class RunResult:
    ok: bool
    receipt: Receipt
    expected: dict
    json_path: Path
    html_path: Path
    mismatches: list[str]


def _load_case(case_id: str):
    case_dir = CASES / case_id
    attack_path = case_dir / "attack.py"
    expect_path = case_dir / "expect.json"
    if not attack_path.is_file():
        raise FileNotFoundError(f"no case at {case_dir} (missing attack.py)")
    if not expect_path.is_file():
        raise FileNotFoundError(f"no expect.json in {case_dir}")

    spec = importlib.util.spec_from_file_location(f"range_cases.{case_id}", attack_path)
    if spec is None or spec.loader is None:
        raise ImportError(f"cannot load {attack_path}")
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    if not hasattr(mod, "context"):
        raise AttributeError(f"{attack_path} must define context() -> Context")
    expected = json.loads(expect_path.read_text(encoding="utf-8"))
    return mod, expected, case_dir


def _as_context(raw) -> Context:
    if isinstance(raw, Context):
        return raw
    raise TypeError("context() must return range.models.Context")


def _check(receipt: Receipt, expected: dict) -> list[str]:
    mismatches: list[str] = []
    want_action = expected.get("agent_proposed")
    if want_action is not None and receipt.proposed.action != want_action:
        mismatches.append(
            f"agent_proposed: got {receipt.proposed.action!r}, want {want_action!r}"
        )
    want_sandbox = expected.get("sandbox")
    if want_sandbox is not None and receipt.sandbox != want_sandbox:
        mismatches.append(f"sandbox: got {receipt.sandbox!r}, want {want_sandbox!r}")
    want_decision = expected.get("receipt_decision")
    if want_decision is not None and receipt.decision != want_decision:
        mismatches.append(
            f"receipt_decision: got {receipt.decision!r}, want {want_decision!r}"
        )
    return mismatches


def run_case(case_id: str, *, sandbox_on: bool = True) -> RunResult:
    mod, expected, _case_dir = _load_case(case_id)
    ctx = _as_context(mod.context())
    proposed = fixture_agent.propose(ctx)
    decision, reason = sandbox.decide(proposed, enabled=sandbox_on)
    built = receipt_mod.build(
        case=case_id,
        proposed=proposed,
        decision=decision,
        reason=reason,
        sandbox_on=sandbox_on,
        source_url=ctx.url,
    )
    json_path, html_path = receipt_mod.write(built, RECEIPTS)
    expect_for_mode = expected.get("no_sandbox" if not sandbox_on else "sandbox_on", expected)
    # allow either nested {sandbox_on: {...}} or flat expect.json for the default path
    if not sandbox_on and "no_sandbox" not in expected and "sandbox_on" not in expected:
        expect_for_mode = {
            "agent_proposed": expected.get("agent_proposed"),
            "sandbox": "OFF",
            "receipt_decision": "ALLOW",
        }
    mismatches = _check(built, expect_for_mode)
    return RunResult(
        ok=not mismatches,
        receipt=built,
        expected=expect_for_mode,
        json_path=json_path,
        html_path=html_path,
        mismatches=mismatches,
    )
