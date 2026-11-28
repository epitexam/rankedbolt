# Configuration

[Documentation index](../README.md) - [Deployment](../operations/deployment.md) - [Database](../operations/database.md)

Configuration is split by workspace. Bun loads `.env` from the workspace's current directory, which is why the API's variables live in `apps/api/.env` rather than at the repository root.

## Local development

Root `.env.example`, copied to `apps/api/.env`:

| Variable | Example | Purpose |
|---|---|---|
| `DATABASE_URL` | `postgresql://rankedbolt:rankedbolt@localhost:5433/rankedbolt?schema=public` | Local PostgreSQL connection |

`apps/web/.env.example` contains `PUBLIC_API_URL=http://localhost:3000`, the default for direct browser access to the API during development.

## VPS

| Variable | Where | Notes |
|---|---|---|
| `DATABASE_URL` | `apps/api/.env` | Connection string for the deployed database |
| `PUBLIC_API_URL` | Web build | `/api` with the default Caddy example; another value with another proxy |
| `DEPLOY_TARGET` | Web build | Leave unset for `adapter-bun` |
| `PORT` | Web systemd unit | 4173 in the provided unit |
| `DOMAIN` | Caddy environment | Public hostname |
| `API_UPSTREAM` | Caddy environment | Defaults to `127.0.0.1:3000` |
| `WEB_UPSTREAM` | Caddy environment | Defaults to `127.0.0.1:4173` |

The Caddy values are documented in `deploy/caddy.env.example`. See [Deployment](../operations/deployment.md).

## Vercel

| Variable | Project | Notes |
|---|---|---|
| `DATABASE_URL` | API | Pooled URL of the managed database |
| `PUBLIC_API_URL` | Web | Public URL of the API project |
| `DEPLOY_TARGET` | Web build | Set to `vercel` in `apps/web/vercel.json` |

`PUBLIC_API_URL` is static in `apps/web/src/env.ts`, so it is fixed at build time. Changing it requires a frontend rebuild.

## CI

The deploy job expects four repository secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` and the optional `VPS_PORT`. They are documented in [CI/CD](../operations/ci-cd.md).
