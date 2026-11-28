# Architecture overview

[Documentation index](../README.md) - [Getting started](../guides/getting-started.md)

The repository is a Bun monorepo: `apps/*` holds executables, `packages/*` holds libraries. Dependency versions are centralized in the catalog of the root `package.json`.

## Backend

- The API is a modular monolith: one folder per bounded context under `apps/api/src/modules/`.
- Each module follows clean architecture internally; the module layout is the template to follow when the business logic arrives.
- `src/app.ts` is the composition root: it assembles modules and exports the `App` type.
- `src/main.ts` only starts the server with `listen`. Vercel uses the default export from `app.ts` instead, because `listen` is not supported there.
- The Eden client imports only the `App` type, never the server entry point.

## Prisma 7

- The schema contains no datasource URL. `apps/api/prisma.config.ts` holds the configuration, and the application client uses `PrismaPg`.
- Generated files live under `src/generated` and are ignored by Git. Run `bun run db:generate` before a typecheck on a fresh clone; CI does the same.
- A schema with no model is accepted by Prisma 7.10, which is why the skeleton generates successfully.

See [Database](../operations/database.md) for the local PostgreSQL setup.

## Frontend

- SvelteKit uses `@sveltejs/adapter-bun` by default, producing a standalone Bun server with a configurable `PORT`.
- Setting `DEPLOY_TARGET=vercel` selects `@sveltejs/adapter-vercel` with the `bun1.x` runtime instead.
- API calls go through `packages/api-client`, typed from `App`.
- In development the API listens on port 3000 and the web app on port 5173. There is no Vite proxy by default: the browser uses `PUBLIC_API_URL`, which defaults to `http://localhost:3000`.

`PUBLIC_API_URL` is declared static in `apps/web/src/env.ts`, so it is frozen at build time. Changing it requires rebuilding the frontend. See [Configuration](../reference/configuration.md).

## Type flow

```text
schema.prisma -> Prisma client + Prismabox models -> Elysia routes -> App type -> Eden client -> SvelteKit
```

Nothing is generated for the client itself: the type crosses the workspace boundary at compile time.

## Layer boundaries to preserve

- Application code never mentions a reverse proxy, a public domain or a deployment target.
- The only cross-origin concern today is the CORS plugin in `app.ts`, needed for Vercel where the API and web live on different origins.
- On a VPS the same-origin `/api` prefix is handled by the proxy, not by the application. See [Deployment](../operations/deployment.md).
