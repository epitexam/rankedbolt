# Deployment

[Documentation index](../README.md) - [CI/CD](ci-cd.md) - [Configuration](../reference/configuration.md)

Two targets are supported: Docker Compose (self-hosted, two images plus PostgreSQL) and Vercel (two projects, Bun runtime in beta). The application code is the same; only the frontend adapter and the way environment variables are supplied change.

## Docker

The root `Dockerfile` is multi-stage and produces three targets from the same context:

| Target    | Content                                                                    | Port |
| --------- | -------------------------------------------------------------------------- | ---- |
| `migrate` | Prisma CLI and the committed migrations; runs `prisma migrate deploy` once | —    |
| `api`     | Standalone bundle `apps/api/dist/main.js`                                  | 3000 |
| `web`     | Standalone `@sveltejs/adapter-bun` server from `apps/web/build`            | 4173 |

Docker builds select the Bun adapter with `DEPLOY_TARGET=docker` in `apps/web/vite.config.ts`; Vercel remains the default. `docker-compose.yml` is the **full-stack context**: PostgreSQL, one-shot migrations, API and web. For developing with Bun on the host, use `docker-compose.dev.yml` via `bun run db:up` instead — it contains PostgreSQL and an optional Mailpit service (`bun run mail:up`).

```bash
bun run stack:up
bun run stack:down
```

Key details:

- `deps` runs `bun ci` from the root so workspaces and the version catalog are respected. The build stage runs `db:generate` before compiling, because the Prisma and Prismabox output is gitignored.
- The database is reached at `postgres:5432` inside the Compose network. Host port 5433 is only for direct local access from the machine.
- `PUBLIC_API_URL` is a **build argument** for the web image: it is a static `PUBLIC_*` variable and is baked into the bundle. Pass a browser-reachable URL (`http://localhost:3000` in local Compose, the public API URL in production) — a Docker service name such as `api:3000` would not resolve in the browser.
- The `api` service waits for `migrate` to complete successfully, then exposes a `/health` healthcheck.
- Better Auth rate limiting is stored in the `rateLimit` table (created by the `auth-hardening` migration), with tighter limits on `/sign-in/email` and `/sign-up/email`.
- Authentication requires `BETTER_AUTH_SECRET` (supplied from the host environment), `BETTER_AUTH_URL` and `WEB_ORIGIN`; all three are mandatory. The CORS plugin uses `WEB_ORIGIN` explicitly with `credentials: true` so the web app can send cookies. `BETTER_AUTH_SECRETS` is optional and only used during a rotation.
- The Caddy overlay keeps `/api/auth/*` intact: Better Auth owns that path. Other `/api/*` requests still have the prefix stripped.
- `apps/api/prisma/migrations/20261128000000_init` is the committed baseline; it contains no models yet, but gives `migrate deploy` a real migration history.

### Same-origin with Caddy (optional)

`docker-compose.caddy.yml` is an **optional overlay**, not the default deployment. It removes the host ports of `api` and `web`, rebuilds the web image with `PUBLIC_API_URL=/api`, and starts Caddy as the single entry point:

```bash
DOMAIN=example.com bun run stack:caddy
```

Use `deploy/caddy.env.example` if you prefer an env file (`--env-file deploy/caddy.env.example`). Caddy terminates TLS and uses `deploy/Caddyfile`:

```caddyfile
{$DOMAIN:localhost} {
	encode zstd gzip

	# Better Auth owns /api/auth/*: keep its path intact.
	handle /api/auth/* {
		reverse_proxy {$API_UPSTREAM:api:3000}
	}

	handle /api/* {
		uri strip_prefix /api
		reverse_proxy {$API_UPSTREAM:api:3000}
	}

	handle {
		reverse_proxy {$WEB_UPSTREAM:web:4173}
	}
}
```

`DOMAIN` defaults to `localhost`, so the overlay can be tested locally without DNS. For a real domain, point DNS at the host and open ports 80/443; Caddy obtains the certificate automatically. `API_UPSTREAM` and `WEB_UPSTREAM` default to the Compose service names and can be overridden if the services live elsewhere.

The overlay sets `NODE_ENV=production` on the `api` service so Better Auth issues `Secure` cookies, and derives `BETTER_AUTH_URL` and `WEB_ORIGIN` from `DOMAIN` so links and CSRF checks use the public HTTPS origin. Without `NODE_ENV=production`, Better Auth treats the container as a development instance even behind HTTPS.

This is one option, not a requirement: keeping the default Compose file and calling the API through an absolute `PUBLIC_API_URL` (as on Vercel) works just as well, and any other reverse proxy can replace Caddy. The CORS plugin stays enabled for that case. When using the **base Compose file in production**, set `NODE_ENV=production` in the host environment — the file defaults to `development` for local `stack:up`. Vercel sets `NODE_ENV=production` automatically.

## Vercel

The API and the web app are deployed as two projects from the same repository.

### Prerequisites

1. A managed PostgreSQL database with a pooler, such as Prisma Postgres, Neon or Supabase. The local Compose database is not available on Vercel.
2. Two Vercel projects:
   - API: Root Directory `apps/api`, Elysia preset, the provided `apps/api/vercel.json`. Vercel detects Elysia through `src/app.ts`, which re-exports the app assembled in `@rankedbolt/api-contract`; `listen()` stays reserved for local development.
   - Web: Root Directory `apps/web`, SvelteKit preset, the provided `apps/web/vercel.json`. The adapter is `@sveltejs/adapter-vercel` with `runtime: 'bun1.x'`.
3. Both projects pinned to the same Bun version: `packageManager` in the root `package.json` and `bunVersion: "1.4.x"` in each `vercel.json`.

### Environment variables

| Variable             | Project | Role                                                   |
| -------------------- | ------- | ------------------------------------------------------ |
| `DATABASE_URL`       | API     | Pooled connection string of the managed database       |
| `BETTER_AUTH_SECRET` | API     | Secret from the platform's env settings                |
| `BETTER_AUTH_URL`    | API     | Public URL of the API project                          |
| `WEB_ORIGIN`         | API     | Public URL of the web project for credentialed CORS    |
| `PUBLIC_API_URL`     | Web     | Public URL of the API project, used by the Eden client |

`PUBLIC_API_URL` is static in `apps/web/src/env.ts`, so it is frozen at build time. It defaults to `http://localhost:3000` locally; on Vercel it must be set to the API project's public URL. Browser calls are cross-origin there, which is why `@elysia/cors` is enabled in `app.ts`.

### Deploy

1. Set `DATABASE_URL` on the API project and deploy it first. Its build runs `prisma generate` because the generated client is gitignored.
2. Set `PUBLIC_API_URL` on the web project (Related Projects can inject it automatically), then deploy it.
3. Confirm `https://<api-domain>/health` returns `{"status":"ok"}` and that the web page reports the same status.

Branch protection on `main` should require the `quality` job from [CI/CD](ci-cd.md) to pass before a deployment is promoted.
