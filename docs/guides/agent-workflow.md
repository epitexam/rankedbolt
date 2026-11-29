# Agent workflow

[Documentation index](../README.md) - [Architecture overview](../architecture/overview.md) - [AGENTS.md](../../AGENTS.md)

Coding agents follow the rules in the root `AGENTS.md` and in `packages/api-contract/AGENTS.md`. Project agents are defined in `.opencode/agents/`; the built-in `build` agent is overridden with guardrails that refuse common check bypasses.

## The agents

| Agent                   | Mode                    | Role                                                                                                                          |
| ----------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `build`                 | primary                 | Default coding agent; follows `AGENTS.md`, refuses `--no-verify`, `core.hooksPath`, `SKIP_SIMPLE_GIT_HOOKS` and forced pushes |
| `ddd-architect`         | subagent, read-only     | Designs a bounded context before code: language, aggregates, invariants, events, ports, open questions                        |
| `module-builder`        | subagent, scoped writes | Scaffolds a context from `health/`, editing only `packages/api-contract/src/modules/**`                                       |
| `architecture-reviewer` | subagent, read-only     | Strict DDD/Clean review of the diff                                                                                           |
| `test-guardian`         | subagent, read-only     | Checks tests for every use case, adapter and controller                                                                       |
| `docs-advisor`          | subagent, read-only     | Detects drift in `AGENTS.md` and `docs/`, proposes exact diffs                                                                |

## Standard sequence

1. **Design** — give the business problem to `ddd-architect`; resolve its open questions with a human before coding. The design must state which existing bounded context owns the change in the modular monolith — or justify a new one — and which published DTO other contexts would consume. A new deployable is never the answer by default.
2. **Scaffold** — ask `module-builder` to create the bounded context from the golden source.
3. **Implement** — the primary agent fills in the design, keeping dependencies inward.
4. **Review** — request `architecture-reviewer` and `test-guardian` reports.
5. **Docs** — request `docs-advisor` if rules or documentation changed.
6. **Verify** — run `bun run lint`, `bun run agents:check`, `bun run check`, `bun run test`, `bun run build`; report only actual output. `agents:check` protects the agent definitions from silent drift, such as a formatter altering a shell deny pattern.
7. **Merge** — follow the merge protocol in `AGENTS.md`: clean tree, green pipeline and reviews, explicit human approval of the exact merge, then `git merge --no-ff`. Rerun the full pipeline on the merge result before pushing. A human may still merge manually.

## Example prompts

```text
Use ddd-architect to design a "leaderboard" bounded context from this requirement: …
Treat it as a new context inside the existing modular monolith, not a separate service.
```

```text
Use module-builder to scaffold the leaderboard context from the golden source.
```

```text
Use architecture-reviewer and test-guardian to review my current changes.
```

## Current library docs

Use the `context7` MCP server configured in `opencode.jsonc` to check current documentation for Bun, Elysia, Prisma, SvelteKit, Better Auth and other libraries. Prefer it over training data or ad-hoc web searches when checking an API or a version-specific setting.

## Report format

`architecture-reviewer`, `test-guardian` and `docs-advisor` read `AGENTS.md` as the source of truth; their agent files define only the role and the output. They return:

```text
VERDICT: PASS | FAIL
Findings:
- [SEVERITY] rule — path:line — evidence — suggested fix
```

`docs-advisor` replaces the findings list with exact unified diffs. Raw agent transcripts are not forwarded.

## Test the instructions

Treat `AGENTS.md` as living documentation. Periodically give an agent only `AGENTS.md` and a normal task, then see where it gets stuck. Every mistake that the rules did not prevent becomes a new rule here or a new dependency-cruiser check.

## Limits

Agent permissions are guardrails, not a security boundary. A shell command can sometimes be rephrased; CI is the authority once `quality` is configured as a required check on `main` (GitHub branch protection, manual setup). Treat pipeline output as the only evidence that a check passed.

Keep one feature per session. Start a fresh session for the next feature, and request reviews from fresh-context subagents rather than asking the same context that wrote the code to review it.
