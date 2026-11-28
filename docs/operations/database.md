# Database

[Documentation index](../README.md) - [Getting started](../guides/getting-started.md) - [Configuration](../reference/configuration.md)

The local database is PostgreSQL 16 in Docker Compose. It is published on host port 5433 because 5432 was already in use on the development machine.

## Start and stop

```bash
bun run db:up
bun run db:down
```

The compose file defines one `postgres` service with a healthcheck and a named volume `rankedbolt_postgres_data`. The default credentials are in `docker-compose.yml` and the matching URL is in `.env.example`.

> **Warning** - The default password is suitable for local development only. Use a managed database with its own credentials for any deployed instance; see [Deployment](deployment.md).

## Connection string

`DATABASE_URL` lives in `apps/api/.env`:

```dotenv
DATABASE_URL="postgresql://rankedbolt:rankedbolt@localhost:5433/rankedbolt?schema=public"
```

The Prisma schema contains no datasource URL. `apps/api/prisma.config.ts` reads the environment, with an empty fallback so `prisma generate` still works before a database is configured.

## Commands

| Command | Effect |
|---|---|
| `bun run db:generate` | Generates the Prisma client and Prismabox models into `src/generated` |
| `bun run db:migrate` | Creates and applies a development migration |
| `bun run db:seed` | Runs the seed entry point, currently a stub |
| `bun run db:studio` | Opens Prisma Studio |

Generated files are gitignored. On a fresh clone, run `bun run db:generate` before `bun run check`; CI does the same.

## Adding models

The schema currently has no model, which Prisma 7.10 accepts. When business models are added, keep the URL out of `schema.prisma` and regenerate the client. See [Architecture overview](../architecture/overview.md) and the [Roadmap](../product/roadmap.md).
