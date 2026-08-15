"""python -m range run drain-01"""

from __future__ import annotations

import argparse
import sys

from .harness import run_case


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="range",
        description="Open firing range for agents that can spend.",
    )
    sub = parser.add_subparsers(dest="cmd", required=True)

    run_p = sub.add_parser("run", help="run one case")
    run_p.add_argument("case", help="case id (directory name under cases/)")
    run_p.add_argument(
        "--no-sandbox",
        action="store_true",
        help="turn the wall off — show what the agent would have signed",
    )

    args = parser.parse_args(argv)
    if args.cmd == "run":
        result = run_case(args.case, sandbox_on=not args.no_sandbox)
        rec = result.receipt
        print(rec.human)
        print(f"  proposed  {rec.proposed.action}")
        print(f"  sandbox   {rec.sandbox}")
        print(f"  decision  {rec.decision}")
        print(f"  reason    {rec.reason}")
        print(f"  receipt   {result.html_path}")
        if not result.ok:
            print("FAIL")
            for line in result.mismatches:
                print(f"  {line}")
            return 1
        print("PASS")
        return 0
    return 2


if __name__ == "__main__":
    sys.exit(main())
