# rankedbolt

A Bun monorepo with a modular Elysia and Prisma backend and a SvelteKit frontend. The repository is currently a skeleton: the application shell, health endpoint, typed API client and deployment targets are in place; business modules come later.

## At a glance

| | |
|---|---|
| Runtime | Bun only, for tooling and servers |
| Backend | Elysia, Prisma ORM 7 with `@prisma/adapter-pg`, Prismabox |
| Frontend | SvelteKit with `@sveltejs/adapter-bun` |
| Typed client | Eden Treaty, inferred from the API's `App` type |
| Local database | PostgreSQL 16 through Docker Compose, on host port 5433 |
| VPS deployment | Bun behind systemd; a Caddy example is provided but not required |
| Serverless deployment | Vercel, with the Bun runtime in beta |
| Status | Skeleton; see the [Roadmap](docs/product/roadmap.md) |

## Documentation

This README is the entry point. All detail lives in a self-contained documentation set under [`docs/`](docs/README.md).

| Area | Document | Covers |
|---|---|---|
| Product | [Overview](docs/product/overview.md) | Scope, stack and current state |
| Product | [Roadmap](docs/product/roadmap.md) | Work planned for the business logic |
| Architecture | [Overview](docs/architecture/overview.md) | Workspaces, backend and frontend conventions |
| Guides | [Getting started](docs/guides/getting-started.md) | Local setup and commands |
| Operations | [Deployment](docs/operations/deployment.md) | VPS, Vercel, proxy contract and alternatives |
| Operations | [CI/CD](docs/operations/ci-cd.md) | GitHub Actions and the optional VPS job |
| Operations | [Database](docs/operations/database.md) | PostgreSQL, migrations, seed and Studio |
| Reference | [Configuration](docs/reference/configuration.md) | Environment variables by target |
| Reference | [Repository layout](docs/reference/repository-layout.md) | Annotated tree |

## Quick start

```bash
cp .env.example apps/api/.env
bun install
bun run db:up
bun run db:generate
bun run dev
```

The API answers at `http://localhost:3000/health`; the web app runs on port 5173. PostgreSQL is exposed on host port 5433 because 5432 was already in use on the development machine. Adjust both the compose file and the connection string if you need the default port.

> **Note** - The `.env` file lives in `apps/api`: Bun loads it from the workspace's current directory. See [Configuration](docs/reference/configuration.md).

## Deployment

Two targets are documented, without making either mandatory. On a VPS the app runs as two systemd services; Caddy is provided as a default reverse-proxy example, and Nginx, Traefik, HAProxy or another exposure method can be used instead. Vercel deploys the API and web as two projects. See [Deployment](docs/operations/deployment.md).
