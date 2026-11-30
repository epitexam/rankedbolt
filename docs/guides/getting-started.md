# Getting started

[Documentation index](../README.md) - [Architecture overview](../architecture/overview.md) - [Database](../operations/database.md)

## Prerequisites

- Bun 1.4 or newer. It is the only runtime and package manager.
- Docker with Compose v2, for the local PostgreSQL container.

## Setup

```bash
cp .env.example .env          # Compose interpolation and bun run scripts
cp .env.example apps/api/.env # API runtime when launched from its workspace
bun install
bun run db:up
bun run db:generate
bun run dev
```

- API: `http://localhost:3000/health`
- Auth: `http://localhost:3000/api/auth/*`
- Web: `http://localhost:5173`

Two local env files are used: the root `.env` for Compose interpolation and `bun run` scripts, and `apps/api/.env` when the API is started from its own workspace. Both come from `.env.example`; keep `NODE_ENV=development`, generate a real `BETTER_AUTH_SECRET` with `openssl rand -base64 32`, and keep both files in sync. `NODE_ENV=development` lets Better Auth resolve the local client as `127.0.0.1` for rate limiting; Vercel and the Caddy overlay use `production`. See [Configuration](../reference/configuration.md).

> **Note** - `bun run db:up` uses `docker-compose.dev.yml`, which contains PostgreSQL and an optional Mailpit service (started with `bun run mail:up`). It is published on host port 5433 because 5432 was already occupied. If you change the port, update both that file and `DATABASE_URL`.

To inspect verification and reset links locally, start the optional Mailpit service from the dev Compose file with `bun run mail:up`, set `MAIL_PROVIDER=smtp`, `SMTP_HOST=127.0.0.1`, `SMTP_PORT=1025` and `MAIL_FROM` in `apps/api/.env`, then open `http://127.0.0.1:8025`. `REQUIRE_EMAIL_VERIFICATION=true` (the default in `.env.example`) blocks sign-in until the link in Mailpit is opened; the login page can resend it. Set that flag to `false` in production until a real provider is verified. Mailpit captures messages; it never delivers to real recipients. Use `bun run mail:down` to stop it.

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
| `bun run mail:up`, `bun run mail:down`   | Start or stop the local Mailpit SMTP sink              |
| `bun run stack:up`, `bun run stack:down` | Start or stop the full container stack                 |
| `bun run stack:caddy`                    | Start the stack behind the optional Caddy overlay      |
| `bun run db:generate`                    | Generates Prisma Client and Prismabox models           |
| `bun run db:migrate`                     | `prisma migrate dev`                                   |
| `bun run db:seed`                        | Seed entry point, currently a stub                     |
| `bun run db:studio`                      | Prisma Studio at `http://localhost:5555`               |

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
