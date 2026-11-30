# Product overview

[Documentation index](../README.md) - [Roadmap](roadmap.md)

rankedbolt is a Bun monorepo organized around a modular backend and a typed frontend. Its business domain is still a skeleton: the structure, both deployment paths (Docker and Vercel), a first identity module and an authenticated SvelteKit frontend are in place.

## Stack

| Area                | Choice                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------- |
| Runtime and tooling | Bun only; one `bun.lock`, one `bun install`                                                 |
| Backend             | Elysia, Prisma ORM 7 with `@prisma/adapter-pg`, Prismabox, Better Auth behind a port        |
| Frontend            | SvelteKit 3 with `adapter-vercel` (Vercel) or `adapter-bun` (Docker)                        |
| Typed client        | Eden Treaty from `@elysia/eden`, inferred from the `App` type in `@rankedbolt/api-contract` |
| Local database      | PostgreSQL 16 in Docker Compose, published on host port 5433                                |
| Code quality        | Biome, TypeScript and `bun:test`                                                            |
| Version policy      | Shared catalog in the root `package.json`                                                   |

## What exists today

- A composition root in `packages/api-contract/src/app.ts` that assembles credentialed CORS, the health module and the identity module.
- An identity context with a `Principal` domain type, an `AuthProvider` port and a Better Auth anti-corruption adapter mounted at `/api/auth/*`.
- A mailing context with a `MailSender` port, a `SendMail` use case, console and SMTP adapters and a fail-closed default; it publishes `MailRequest` and `sendMail` to identity.
- A server entry point in `apps/api/src/main.ts` that calls `listen`; Vercel imports the app directly instead.
- A Prisma configuration with no URL in the schema; the connection string comes from `apps/api/.env`.
- An Eden client package that imports only the `App` type from the API contract package.
- A SvelteKit app whose API base URL is a static, build-time variable, with a global stylesheet at `src/lib/styles/theme.css` loaded in the root layout.
- Email login and register pages at `/login` and `/register`, plus public password reset pages at `/forgot-password` and `/reset-password`, backed by the Better Auth Svelte client in `src/lib/auth-client.ts`.
- Email verification is required in development, with a resend action on the login page; auto sign-in happens after a successful verification.
- A server hook (`src/hooks.server.ts`) that requires a session on every route except the public pages `/login`, `/register`, `/forgot-password` and `/reset-password`, and redirects anonymous requests to `/login?next=…`.
- An authenticated `(app)` route group with a shared navbar, plus an error page at `src/routes/+error.svelte`.
- An Atomic Design component library under `src/lib/components/` (`atoms/`, `molecules/`, `organisms/`) and page templates under `src/lib/templates/`.
- A multi-stage Dockerfile and a Compose file for API, web, migrations and PostgreSQL.
- An optional Compose overlay with Caddy for same-origin `/api` deployments; it is not the default.
- Vercel configurations for both the API and the web app.
- A GitHub Actions workflow that runs lint, architecture checks, typecheck, tests and builds, with Dependabot keeping actions current.
- Executable Clean Architecture/DDD rules (dependency-cruiser, architecture tests and `AGENTS.md` files) enforced in CI.

> **Note** - The health module only verifies the stack; the identity module owns authentication.

## What this repository is not

- It is not a finished product: no real mail provider is configured (only local `console`/Mailpit sinks and a fail-closed adapter), email verification is gated in development by `REQUIRE_EMAIL_VERIFICATION=true` but stays off in production until a real provider is configured, and no SSO/social provider is configured.
- It does not bundle a reverse proxy; same-origin `/api` setups need an external proxy in front of the containers.
- It does not use a second package manager or runtime alongside Bun.

## Reading order

1. [Getting started](../guides/getting-started.md) to run it locally.
2. [Architecture overview](../architecture/overview.md) for the conventions behind the layout.
3. [Roadmap](roadmap.md) for what comes next.
4. [Deployment](../operations/deployment.md) when it is time to publish it.
