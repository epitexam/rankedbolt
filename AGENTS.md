# AGENTS.md

Instructions for coding agents working on rankedbolt. Human-facing documentation lives in [`README.md`](README.md) and [`docs/`](docs/README.md).

## Project

Bun monorepo. `apps/*` are deployables, `packages/*` are libraries. The Elysia application and every business module live in `packages/api-contract`; `apps/api` only boots it and owns the Prisma schema. Dependencies flow from apps to packages, never the reverse.

## Architecture is strict

The backend follows Clean Architecture and DDD **to the letter**. Read [`packages/api-contract/AGENTS.md`](packages/api-contract/AGENTS.md) before changing backend code, and use `packages/api-contract/src/modules/health/` as the golden source.

Non-negotiable rules:

- `domain/` depends on nothing: no framework, ORM, auth library or HTTP type.
- `application/` depends on domain types and ports only. Use cases never import Elysia, Prisma, Prismabox or Better Auth.
- `infrastructure/` implements ports; it never imports `interface/`.
- `interface/` translates HTTP to use-case calls and back; no business rules there.
- Each bounded context exposes only `index.ts`, which is also its composition point.
- No bounded context imports another context's layers directly.
- External libraries stay at the edge. Better Auth, when introduced, lives only in `identity/infrastructure/` and `interface/`; its types are mapped to the domain `Principal`.

A written rule that is not checked is not a rule. The checks are:

- `bun run arch` — dependency-cruiser rules in `.dependency-cruiser.cjs`
- `bun test` — architecture tests in `packages/api-contract/src/architecture.test.ts`
- `bun run check` — runs `arch` before TypeScript, and CI requires `quality` on `main`
- A `simple-git-hooks` pre-commit hook (configured in `package.json`) runs `arch` and `lint` before any commit

Never disable, skip or weaken a rule to make a change pass: no `--no-verify`, no `SKIP_SIMPLE_GIT_HOOKS`, no config changes to bypass a check. Fix the code instead.

## Commands

```bash
bun install
bun run db:up          # PostgreSQL only
bun run dev            # API on :3000, web on :5173
bun run lint           # Biome
bun run check          # arch + typecheck of every workspace
bun run test           # bun:test in apps/ and packages/
bun run build          # API bundle + SvelteKit build
docker compose up --build
```

## Definition of done

Before claiming a task is complete, run `bun run lint`, `bun run check`, `bun run test` and `bun run build` and fix every failure. Report results from the actual command output; never claim a check passed without running it. Do not use `git commit --no-verify`, do not change `core.hooksPath`, and do not merge your own work — open a change and let the pipeline and a human decide.

## Style

English for code, comments and documentation. Biome owns formatting and linting; do not hand-format around it. Prefer named exports, immutable domain objects and explicit ports over service locators.
