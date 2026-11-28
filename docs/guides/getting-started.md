# Getting started

[Documentation index](../README.md) - [Architecture overview](../architecture/overview.md) - [Database](../operations/database.md)

## Prerequisites

- Bun 1.4 or newer. It is the only runtime and package manager.
- Docker with Compose v2, for the local PostgreSQL container.

## Setup

```bash
cp .env.example apps/api/.env
bun install
bun run db:up
bun run db:generate
bun run dev
```

- API: `http://localhost:3000/health`
- Web: `http://localhost:5173`

The `.env` file lives in `apps/api` because Bun loads it from the workspace's current directory. The root `.env.example` contains the local connection string only. See [Configuration](../reference/configuration.md).

> **Note** - PostgreSQL is published on host port 5433 because 5432 was already occupied on the development machine. If you change the port, update both `docker-compose.yml` and `DATABASE_URL`.

## Commands

| Command | Effect |
|---|---|
| `bun run dev` | API in watch mode plus the Vite frontend under Bun |
| `bun run dev:api`, `bun run dev:web` | One service only |
| `bun run build` | Builds the API and the web app |
| `bun run check` | Typechecks all workspaces |
| `bun run test` | `bun test` |
| `bun run db:up`, `bun run db:down` | Start or stop PostgreSQL |
| `bun run db:generate` | Generates Prisma Client and Prismabox models |
| `bun run db:migrate` | `prisma migrate dev` |
| `bun run db:seed` | Seed entry point, currently a stub |
| `bun run db:studio` | Prisma Studio |

## Verify

```bash
bun run check
bun run test
bun run build
DEPLOY_TARGET=vercel bun run --filter @rankedbolt/web build
```

The two builds matter: the first produces the Bun server used on a VPS, the second produces the Vercel adapter output. GitHub Actions runs both; see [CI/CD](../operations/ci-cd.md).

## Next steps

- [Architecture overview](../architecture/overview.md) before adding a module.
- [Deployment](../operations/deployment.md) when publishing.
