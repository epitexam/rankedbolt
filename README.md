# rankedbolt

A Bun monorepo with a modular Elysia and Prisma backend and a SvelteKit frontend. The business domain is still a skeleton. In place: the Elysia API, the typed API client, both deployment targets (Vercel and Docker), and a SvelteKit frontend with email login and register pages, a session-based route-protection hook and an Atomic Design component library. Business modules come later.

## At a glance

|                |                                                                                |
| -------------- | ------------------------------------------------------------------------------ |
| Runtime        | Bun only, for tooling and servers                                              |
| Backend        | Elysia, Prisma ORM 7 with `@prisma/adapter-pg`, Prismabox                      |
| Frontend       | SvelteKit 3 with `@sveltejs/adapter-vercel` (Vercel) or `adapter-bun` (Docker) |
| Typed client   | Eden Treaty, inferred from the API's `App` type in `@rankedbolt/api-contract`  |
| Local database | PostgreSQL 16 through Docker Compose, on host port 5433                        |
| Deployment     | Vercel (two projects) or Docker Compose (API, web, migrations, PostgreSQL)     |
| Code quality   | Biome for lint and format, TypeScript, `bun:test`                              |
| Status         | Skeleton; see the [Roadmap](docs/product/roadmap.md)                           |

## Documentation

This README is the entry point. All detail lives in a self-contained documentation set under [`docs/`](docs/README.md).

| Area         | Document                                                 | Covers                                        |
| ------------ | -------------------------------------------------------- | --------------------------------------------- |
| Product      | [Overview](docs/product/overview.md)                     | Scope, stack and current state                |
| Product      | [Roadmap](docs/product/roadmap.md)                       | Work planned for the business logic           |
| Architecture | [Overview](docs/architecture/overview.md)                | Workspaces, backend and frontend conventions  |
| Architecture | [Context map](docs/architecture/context-map.md)          | Bounded-context relationships                 |
| Architecture | [AGENTS.md](AGENTS.md)                                   | Strict Clean Architecture/DDD and agent rules |
| Guides       | [Getting started](docs/guides/getting-started.md)        | Local setup and commands                      |
| Guides       | [Agent workflow](docs/guides/agent-workflow.md)          | Project agents and review sequence            |
| Operations   | [Deployment](docs/operations/deployment.md)              | Vercel projects and Docker images             |
| Operations   | [CI/CD](docs/operations/ci-cd.md)                        | GitHub Actions quality checks                 |
| Operations   | [Database](docs/operations/database.md)                  | PostgreSQL, migrations, seed and Studio       |
| Reference    | [Configuration](docs/reference/configuration.md)         | Environment variables by target               |
| Reference    | [Repository layout](docs/reference/repository-layout.md) | Annotated tree                                |

## Quick start

```bash
cp .env.example .env
cp .env.example apps/api/.env
bun install
bun run db:up
bun run db:generate
bun run dev
```

The API answers at `http://localhost:3000/health`; the web app runs on port 5173. `bun run db:up` starts only PostgreSQL from `docker-compose.dev.yml`, on host port 5433 because 5432 was already in use. Adjust that file and the connection string if you need the default port.

> **Note** - Two local env files are used: root `.env` for Compose and `bun run` scripts, `apps/api/.env` when the API runs from its workspace. Keep them in sync. See [Configuration](docs/reference/configuration.md).

## Deployment

Two targets are supported: Vercel (two projects, with the Bun runtime in beta) and Docker Compose (API, web and PostgreSQL as services). See [Deployment](docs/operations/deployment.md).

To run everything locally in containers:

```bash
bun run stack:up
```

`docker-compose.yml` is the full-stack context: PostgreSQL, one-shot migrations, API and web. The API answers on port 3000 and the web app on port 4173; PostgreSQL keeps its usual host port 5433. See [Getting started](docs/guides/getting-started.md) for the Bun-on-host workflow.

A ready-to-use same-origin setup is available as an **optional** Compose overlay with Caddy; it is not required:

```bash
DOMAIN=example.com bun run stack:caddy
```

The web app is then served at `https://<domain>/` and its API calls go to `/api`. Without the overlay, nothing changes.
