# Configuration

[Documentation index](../README.md) - [Deployment](../operations/deployment.md) - [Database](../operations/database.md)

Configuration uses two local files, both ignored by Git and both copied from `.env.example`. The root `.env` supplies Compose interpolation and `bun run` scripts; `apps/api/.env` supplies the API when it is started from its own workspace. Keep their values in sync.

## Local development

Root `.env.example`, copied to `apps/api/.env`:

| Variable             | Example                                                                      | Purpose                                                 |
| -------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------- |
| `DATABASE_URL`       | `postgresql://rankedbolt:rankedbolt@localhost:5433/rankedbolt?schema=public` | Local PostgreSQL connection                             |
| `BETTER_AUTH_SECRET` | output of `openssl rand -base64 32`                                          | Better Auth signing/encryption secret (≥ 32 characters) |
| `BETTER_AUTH_URL`    | `http://localhost:3000`                                                      | Public base URL of the API                              |
| `WEB_ORIGIN`         | `http://localhost:5173`                                                      | Explicit CORS origin allowed with credentials           |

`apps/web/.env.example` contains `PUBLIC_API_URL=http://localhost:3000`, the default for direct browser access to the API during development. Never commit a real `BETTER_AUTH_SECRET`.

## Docker Compose

| Variable             | Where                        | Notes                                                                 |
| -------------------- | ---------------------------- | --------------------------------------------------------------------- |
| `DATABASE_URL`       | `api` and `migrate` services | Uses the internal host `postgres:5432`, not the published 5433        |
| `BETTER_AUTH_SECRET` | `api` service                | Must be supplied from the host environment                            |
| `BETTER_AUTH_URL`    | `api` service                | Public base URL of the API                                            |
| `WEB_ORIGIN`         | `api` service                | Required; CORS origin and Better Auth trusted origin                  |
| `TRUSTED_PROXIES`    | `api` service                | IPs/CIDRs allowed to set forwarded headers for rate limiting          |
| `PUBLIC_API_URL`     | Web image **build arg**      | Must be reachable by the browser; defaults to `http://localhost:3000` |
| `PORT`               | `api` and `web` services     | 3000 and 4173 respectively                                            |

`PUBLIC_API_URL` is static in `apps/web/src/env.ts`: it is fixed at build time and changing it requires rebuilding the web image. Docker builds select `adapter-bun` with `DEPLOY_TARGET=docker` inside the Dockerfile.

`WEB_ORIGIN` is used twice: by the CORS plugin with `credentials: true`, and by Better Auth's `trustedOrigins` so browser requests with an `Origin` header (notably `sign-out`) are not rejected as CSRF. It is required — there is no localhost fallback in production.

`TRUSTED_PROXIES` is a comma-separated list of IPs or CIDR ranges. Better Auth reads `X-Forwarded-For` from those proxies to apply per-client rate limits; clients must not be able to forge that header.

`docker-compose.dev.yml` has only the `postgres` service, so none of these auth variables are needed for `bun run db:up`. They are required by `bun run stack:up`, which uses `docker-compose.yml`.

### Optional Caddy overlay

When `docker-compose.caddy.yml` is used, the web image is rebuilt with `PUBLIC_API_URL=/api` and the API/web host ports are removed. These variables configure Caddy:

| Variable       | Default     | Purpose                                                      |
| -------------- | ----------- | ------------------------------------------------------------ |
| `DOMAIN`       | `localhost` | Public hostname handled by Caddy (TLS certificate via Caddy) |
| `API_UPSTREAM` | `api:3000`  | Upstream for `/api/*`, after the prefix is stripped          |
| `WEB_UPSTREAM` | `web:4173`  | Upstream for all other requests                              |

The defaults work inside the Compose network; `deploy/caddy.env.example` documents the overrides.

## Vercel

| Variable             | Project | Notes                                   |
| -------------------- | ------- | --------------------------------------- |
| `DATABASE_URL`       | API     | Pooled URL of the managed database      |
| `BETTER_AUTH_SECRET` | API     | Secret from the platform's env settings |
| `BETTER_AUTH_URL`    | API     | Public URL of the API project           |
| `WEB_ORIGIN`         | API     | Public URL of the web project           |
| `PUBLIC_API_URL`     | Web     | Public URL of the API project           |

`PUBLIC_API_URL` is static in `apps/web/src/env.ts`, so it is fixed at build time. Changing it requires a frontend rebuild. Both `vercel.json` files pin `bunVersion: "1.4.x"`; Vercel builds keep the default `adapter-vercel`.
