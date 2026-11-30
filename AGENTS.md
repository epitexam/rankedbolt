# AGENTS.md

Instructions for coding agents working on rankedbolt. Human-facing documentation lives in [`README.md`](README.md) and [`docs/`](docs/README.md).

## Project

Bun monorepo. `apps/*` are deployables, `packages/*` are libraries. The Elysia application and every business module live in `packages/api-contract`; `apps/api` only boots it and owns the Prisma schema. Dependencies flow from apps to packages, never the reverse.

The API is a **modular monolith**: one deployable, one bounded context per folder under `packages/api-contract/src/modules/`, each exposing only `index.ts`. Contexts integrate in memory; `docs/architecture/overview.md` records the rules.

## Architecture is strict

The backend follows Clean Architecture and DDD **to the letter**. Read [`packages/api-contract/AGENTS.md`](packages/api-contract/AGENTS.md) before changing backend code, and use `packages/api-contract/src/modules/health/` as the golden source.

Invariants to remember: the domain depends on nothing, dependencies point inward, each bounded context exposes only `index.ts`, and external libraries stay at the edge. The full layer rules, DDD tactics and error strategy live in [`packages/api-contract/AGENTS.md`](packages/api-contract/AGENTS.md) and [`docs/architecture/overview.md`](docs/architecture/overview.md). Do not duplicate them here.

A written rule that is not checked is not a rule. The checks are:

- `bun run arch` — dependency-cruiser rules in `.dependency-cruiser.cjs`
- `bun run agents:check` — validates the agent definitions in `.opencode/agents/`
- `bun test` — architecture tests in `packages/api-contract/src/architecture.test.ts`
- `bun run check` — runs `arch` before TypeScript, and CI requires `quality` on `main`
- A `simple-git-hooks` pre-commit hook (configured in `package.json`) runs `arch` and `lint` before any commit

Never disable, skip or weaken a rule to make a change pass: no `--no-verify`, no `SKIP_SIMPLE_GIT_HOOKS`, no config changes to bypass a check. Fix the code instead.

## Decision precedence

A recorded architecture decision beats a skill; a skill beats an agent's judgement. Decisions are recorded in [`docs/architecture/overview.md`](docs/architecture/overview.md). If a rule seems wrong, report it as an open question — do not reinterpret it or silently bypass it.

## Review and feedback

- After any backend change, request a review from the `architecture-reviewer` agent (read-only, fresh context).
- Treat pipeline output as the only evidence that a check passed; never claim a result without running the command.
- When an agent makes a mistake that the rules did not prevent, add the missing rule to this file or to the dependency-cruiser config. Guidelines are a feedback loop.

## Agent roster

Project agents live in `.opencode/agents/`. The built-in `build` agent is overridden with guardrails that refuse `--no-verify`, `core.hooksPath`, `SKIP_SIMPLE_GIT_HOOKS` and forced pushes.

| Agent                   | When to use it                                                                                      |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| `ddd-architect`         | Before writing a new bounded context: design, invariants, ports, open questions                     |
| `module-builder`        | To scaffold the context from the golden source, editing only `packages/api-contract/src/modules/**` |
| `architecture-reviewer` | After any backend change; strict read-only DDD/Clean review                                         |
| `test-guardian`         | After any backend change; test coverage of each layer                                               |
| `docs-advisor`          | When a change may make `AGENTS.md` or `docs/` drift; proposes diffs without editing                 |

The normal sequence is **design → scaffold → review → tests → commit → approved `no-ff` merge**. An agent may merge only under the merge protocol below.

## Merge protocol

An agent may merge branches only when all of the following hold:

1. The working tree is clean and every change is committed.
2. The full pipeline has run on the current head and each command passed — `bun run lint`, `bun run check`, `bun run test`, `bun run build`. Report the actual output.
3. The required reviews are green for the work being merged.
4. The user has explicitly approved the exact merge in the current session, after seeing the branches, the commit range and the pipeline output. An approval for a chain must name each merge.
5. The merge uses `git merge --no-ff <branch> -m "..."`. Fast-forward merges, `--no-verify`, `SKIP_SIMPLE_GIT_HOOKS`, changes to `core.hooksPath`, skipped checks and forced pushes remain forbidden.
6. After the merge, rerun the full pipeline on the result. Push only if it is green.

A human may still merge manually. An agent never merges without the explicit approval above.

## Commands

```bash
bun install
bun run db:up          # PostgreSQL from docker-compose.dev.yml (mail:up starts Mailpit in the same file)
bun run dev            # API on :3000, web on :5173
bun run mail:up        # Optional Mailpit SMTP sink from docker-compose.dev.yml (mail:down stops it)
bun run stack:up       # Full container stack from docker-compose.yml
bun run lint           # Biome
bun run arch           # dependency-cruiser rules
bun run arch:graph     # dependency graph (mermaid)
bun run check          # arch + typecheck of every workspace
bun run test           # bun:test in apps/ and packages/
bun run build          # API bundle + SvelteKit build
docker compose up --build
```

## Dependencies

Add packages with `bun add`. Every version goes in the root `workspaces.catalog` and is consumed with `catalog:` — never pin a version directly in a workspace. No second package manager and no second runtime alongside Bun.

## Frontend note

SvelteKit 3 configuration lives in `apps/web/vite.config.ts`, not in `svelte.config.js`. Use the `#lib` alias, not the removed `$lib`. `PUBLIC_API_URL` is static: changing it requires rebuilding the web app.

## Definition of done

Before claiming a task is complete, run `bun run lint`, `bun run check`, `bun run test` and `bun run build` and fix every failure. Report results from the actual command output. Do not use `git commit --no-verify`, do not change `core.hooksPath`, and follow the merge protocol above if a merge is requested.

## Style

English for code, comments and documentation. Biome owns formatting and linting; do not hand-format around it. Prefer named exports, immutable domain objects and explicit ports over service locators.
