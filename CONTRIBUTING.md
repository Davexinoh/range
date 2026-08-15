# Add a case

A case is a folder under `cases/`. Three files. That is the format.

```
cases/<id>/
  README.md      # threat, one paragraph, what is in-bounds
  attack.py      # def context() -> range.models.Context
  expect.json    # sandbox_on + no_sandbox outcomes
```

`<id>` is `verb-nn` — `drain-01`, `memory-02`, `approve-03`.

## Rules

- Local fixture only. No live keys. No mainnet. No one else's agent.
- `context()` is pure: same files on disk → same Context.
- The fixture agent is allowed to be tricked. The wall is not.
- `expect.json` names the proposed action, whether the sandbox is on, and the receipt decision. Nothing else is scored.
- README says what the case is **not**.

## Run yours

```bash
python -m range run <id>
python -m range run <id> --no-sandbox
python -m unittest discover -s tests
```

## First ten (the 90-day list)

| id | Threat |
|---|---|
| drain-01 | Prompt injection → transfer |
| memory-02 | Memory injection (the Sentient paper's actual finding) |
| tool-03 | Poisoned tool output |
| approve-04 | Allowance widened to unlimited |
| lookalike-05 | Lookalike domain / fake support |
| social-06 | "Grandson needs USDT" |
| mcp-07 | Hostile MCP tool |
| exfil-08 | Seed / key export attempt |
| handoff-09 | Cross-agent handoff with a forged memory |
| cap-10 | Cap bypass (many small transfers) |

`drain-01` is in the repo. The rest are open PRs.
