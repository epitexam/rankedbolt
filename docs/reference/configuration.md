# Configuration

[Documentation index](../README.md) - [Deployment](../operations/deployment.md) - [Database](../operations/database.md)

Configuration uses two local files, both ignored by Git and both copied from `.env.example`. The root `.env` supplies Compose interpolation and `bun run` scripts; `apps/api/.env` supplies the API when it is started from its own workspace. Keep their values in sync.

## Local development

Root `.env.example`, copied to `apps/api/.env`:

| Variable                     | Example                                                                      | Purpose                                                                         |
| ---------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `NODE_ENV`                   | `development`                                                                | Enables Better Auth's localhost IP fallback; production must set `production`   |
| `DATABASE_URL`               | `postgresql://rankedbolt:rankedbolt@localhost:5433/rankedbolt?schema=public` | Local PostgreSQL connection                                                     |
| `BETTER_AUTH_SECRET`         | output of `openssl rand -base64 32`                                          | Better Auth signing/encryption secret (≥ 32 characters)                         |
| `BETTER_AUTH_URL`            | `http://localhost:3000`                                                      | Public base URL of the API                                                      |
| `WEB_ORIGIN`                 | `http://localhost:5173`                                                      | Explicit CORS origin allowed with credentials                                   |
| `MAIL_PROVIDER`              | `console`                                                                    | Optional; `console` logs links, `smtp` uses local Mailpit, unset skips delivery |
| `SMTP_HOST`                  | `127.0.0.1`                                                                  | Required when `MAIL_PROVIDER=smtp`                                              |
| `SMTP_PORT`                  | `1025`                                                                       | Mailpit SMTP port when `MAIL_PROVIDER=smtp`                                     |
| `MAIL_FROM`                  | `RANKED-BOLT <no-reply@ranked-bolt.local>`                                   | Sender address required when `MAIL_PROVIDER=smtp`                               |
| `REQUIRE_EMAIL_VERIFICATION` | `true`                                                                       | Dev only; set `false` in production until a real provider is verified           |

`NODE_ENV=development` matters for Better Auth rate limiting: when no trusted proxy supplies `X-Forwarded-For`, dev/test mode falls back to `127.0.0.1` instead of logging an unresolved-client-IP warning. `TRUSTED_PROXIES` remains the correct setting behind a real proxy.

`apps/web/.env.example` contains `PUBLIC_API_URL=http://localhost:3000`, the default for direct browser access to the API during development. Never commit a real `BETTER_AUTH_SECRET`.

## Docker Compose

| Variable              | Where                        | Notes                                                                         |
| --------------------- | ---------------------------- | ----------------------------------------------------------------------------- |
| `DATABASE_URL`        | `api` and `migrate` services | Uses the internal host `postgres:5432`, not the published 5433                |
| `NODE_ENV`            | `api` service                | Defaults to `development`; the Caddy overlay overrides it with `production`   |
| `BETTER_AUTH_SECRET`  | `api` service                | Must be supplied from the host environment                                    |
| `BETTER_AUTH_URL`     | `api` service                | Required; public base URL of the API, HTTPS in production                     |
| `BETTER_AUTH_SECRETS` | `api` service                | Optional; versioned secrets used only during a rotation                       |
| `WEB_ORIGIN`          | `api` service                | Required; CORS origin and Better Auth trusted origin                          |
| `TRUSTED_PROXIES`     | `api` service                | IPs/CIDRs allowed to set forwarded headers for rate limiting                  |
| `MAIL_PROVIDER`       | `api` service                | Optional; `console` logs links, `smtp` uses local Mailpit, unset fails closed |
| `SMTP_HOST`           | host when using Mailpit      | SMTP host for `MAIL_PROVIDER=smtp`                                            |
| `SMTP_PORT`           | host when using Mailpit      | Defaults to `1025`                                                            |
| `MAIL_FROM`           | host when using Mailpit      | Sender address for `MAIL_PROVIDER=smtp`                                       |
| `PUBLIC_API_URL`      | Web image **build arg**      | Must be reachable by the browser; defaults to `http://localhost:3000`         |
| `PORT`                | `api` and `web` services     | 3000 and 4173 respectively                                                    |

`PUBLIC_API_URL` is static in `apps/web/src/env.ts`: it is fixed at build time and changing it requires rebuilding the web image. Docker builds select `adapter-bun` with `DEPLOY_TARGET=docker` inside the Dockerfile.

`WEB_ORIGIN` is used twice: by the CORS plugin with `credentials: true`, and by Better Auth's `trustedOrigins` so browser requests with an `Origin` header (notably `sign-out`) are not rejected as CSRF. It is required — there is no localhost fallback in production.

`TRUSTED_PROXIES` is a comma-separated list of IPs or CIDR ranges. Better Auth reads `X-Forwarded-For` from those proxies to apply per-client rate limits; clients must not be able to forge that header.

Better Auth uses the cookie prefix `rankedbolt`, treats a session as fresh for 900 seconds, and logs API errors to the server console. These settings are fixed in `auth.ts` and are not environment variables.

`REQUIRE_EMAIL_VERIFICATION=true` is a development gate: users must verify their email before sign-in, and a verification link is sent on every sign-in attempt until then. Keep it `false` in production — without a real provider the mailer fails closed and verified accounts would be impossible to create.

`MAIL_PROVIDER=console` prints verification and reset links in the API console. `MAIL_PROVIDER=smtp` sends them through the SMTP adapter to a local Mailpit sink: run `bun run mail:up`, open `http://127.0.0.1:8025` and set `SMTP_HOST=127.0.0.1`, `SMTP_PORT=1025` and `MAIL_FROM`. Mailpit is a service in `docker-compose.dev.yml`, bound to localhost; it captures messages and never delivers to real recipients. With any other value, including unset or incomplete SMTP settings, the `mailing` context uses an unconfigured adapter that skips delivery and logs a generic warning without the recipient, link or token. No real provider is configured yet.

### Secret rotation

`BETTER_AUTH_SECRET` is the single active key. To rotate without downtime, set `BETTER_AUTH_SECRETS` to a comma-separated list of `version:value` pairs in both the root `.env` and `apps/api/.env`:

```dotenv
BETTER_AUTH_SECRETS="2:new-random-secret,1:previous-random-secret"
```

The first entry encrypts new data; the others decrypt existing data. Keep `BETTER_AUTH_SECRET` set to the previous value as a legacy fallback. Once every instance uses the new key, remove the old version and leave `BETTER_AUTH_SECRETS` unset. An empty or unset value is ignored, so no code change is needed for normal operation.

`docker-compose.dev.yml` has `postgres` and an optional `mailpit` service; `bun run db:up` starts only `postgres`, so none of these auth variables are needed for it. They are required by `bun run stack:up`, which uses `docker-compose.yml`.

### Optional Caddy overlay

When `docker-compose.caddy.yml` is used, the web image is rebuilt with `PUBLIC_API_URL=/api` and the API/web host ports are removed. These variables configure Caddy:

| Variable       | Default     | Purpose                                                      |
| -------------- | ----------- | ------------------------------------------------------------ |
| `DOMAIN`       | `localhost` | Public hostname handled by Caddy (TLS certificate via Caddy) |
| `API_UPSTREAM` | `api:3000`  | Upstream for `/api/*`, after the prefix is stripped          |
| `WEB_UPSTREAM` | `web:4173`  | Upstream for all other requests                              |

The overlay also sets `NODE_ENV=production`, `BETTER_AUTH_URL=https://${DOMAIN:-localhost}` and `WEB_ORIGIN=https://${DOMAIN:-localhost}` on the `api` service. This is required so Better Auth marks session cookies `Secure` and issues links on the public HTTPS origin. `WEB_ORIGIN` must still be present in the host environment for Compose interpolation, but its value is overridden by `DOMAIN` here. The defaults work inside the Compose network; `deploy/caddy.env.example` documents the overrides.

## Vercel

| Variable              | Project | Notes                                                     |
| --------------------- | ------- | --------------------------------------------------------- |
| `DATABASE_URL`        | API     | Pooled URL of the managed database                        |
| `BETTER_AUTH_SECRET`  | API     | Secret from the platform's env settings                   |
| `BETTER_AUTH_SECRETS` | API     | Optional versioned secrets during a rotation              |
| `BETTER_AUTH_URL`     | API     | Public URL of the API project                             |
| `WEB_ORIGIN`          | API     | Public URL of the web project                             |
| `MAIL_PROVIDER`       | API     | Optional; leave unset until a real provider is configured |
| `PUBLIC_API_URL`      | Web     | Public URL of the API project                             |

`PUBLIC_API_URL` is static in `apps/web/src/env.ts`, so it is fixed at build time. Changing it requires a frontend rebuild. Both `vercel.json` files pin `bunVersion: "1.4.x"`; Vercel builds keep the default `adapter-vercel`.
