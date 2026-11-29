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
- Auth: `http://localhost:3000/api/auth/*`
- Web: `http://localhost:5173`

The `.env` file lives in `apps/api` because Bun loads it from the workspace's current directory. The root `.env.example` contains the local database URL and the auth settings; generate a real `BETTER_AUTH_SECRET` with `openssl rand -base64 32`. See [Configuration](../reference/configuration.md).

> **Note** - `bun run db:up` uses `docker-compose.dev.yml`, which contains only PostgreSQL. It is published on host port 5433 because 5432 was already occupied. If you change the port, update both that file and `DATABASE_URL`.

## Commands

| Command                                  | Effect                                                 |
| ---------------------------------------- | ------------------------------------------------------ |
| `bun run dev`                            | API in watch mode plus the Vite frontend under Bun     |
| `bun run dev:api`, `bun run dev:web`     | One service only                                       |
| `bun run build`                          | Builds the API and the web app                         |
| `bun run check`                          | Checks the architecture, then typechecks workspaces    |
| `bun run arch`                           | Runs dependency-cruiser rules on the backend           |
| `bun run arch:graph`                     | Prints the dependency graph (mermaid)                  |
| `bun run agents:check`                   | Validates `.opencode/agents` definitions               |
| `bun run lint`                           | Runs Biome lint and formatting checks                  |
| `bun run format`                         | Applies Biome formatting and safe fixes                |
| `bun run test`                           | Runs tests in `apps/` and `packages/`                  |
| `bun run db:up`, `bun run db:down`       | Start or stop PostgreSQL from `docker-compose.dev.yml` |
| `bun run stack:up`, `bun run stack:down` | Start or stop the full container stack                 |
| `bun run stack:caddy`                    | Start the stack behind the optional Caddy overlay      |
| `bun run db:generate`                    | Generates Prisma Client and Prismabox models           |
| `bun run db:migrate`                     | `prisma migrate dev`                                   |
| `bun run db:seed`                        | Seed entry point, currently a stub                     |
| `bun run db:studio`                      | Prisma Studio                                          |

## Verify

```bash
bun run lint
bun run agents:check
bun run check
bun run test
bun run build
```

GitHub Actions runs the same commands plus the two `docker build` checks; see [CI/CD](../operations/ci-cd.md). `db:up` and `db:down` only target PostgreSQL via the dev Compose file — use `stack:up` for the full stack.

## Docker alternative

The whole stack can run in containers instead of the local Bun processes. This uses `docker-compose.yml` (PostgreSQL, migrations, API and web), not the dev-only file:

```bash
bun run stack:up
bun run stack:down
```

- API: `http://localhost:3000/health`
- Web: `http://localhost:4173`
- PostgreSQL: still published on host port 5433

The `migrate` service applies the committed Prisma migrations before the API starts, and the web image receives `PUBLIC_API_URL` as a build argument. See [Deployment](../operations/deployment.md).

## Next steps

- [Architecture overview](../architecture/overview.md) before adding a module.
- [Deployment](../operations/deployment.md) when publishing.
