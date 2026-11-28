# Architecture overview

[Documentation index](../README.md) - [Getting started](../guides/getting-started.md)

The repository is a Bun monorepo: `apps/*` holds executables, `packages/*` holds libraries. Dependency versions are centralized in the catalog of the root `package.json`.

## Workspaces

| Workspace                  | Role                                                    |
| -------------------------- | ------------------------------------------------------- |
| `@rankedbolt/api-contract` | Elysia application, modules and the exported `App` type |
| `@rankedbolt/api`          | Deployable API entry point and Prisma schema/scripts    |
| `@rankedbolt/api-client`   | Eden client typed from `App`                            |
| `@rankedbolt/web`          | SvelteKit frontend                                      |

Dependencies always flow from `apps/*` to `packages/*`. The API contract package owns the application so the client can consume its type without depending on an app.

## Backend

- The API is a modular monolith: one folder per bounded context under `packages/api-contract/src/modules/`.
- Each module follows clean architecture internally; the module layout is the template to follow when the business logic arrives.
- `packages/api-contract/src/app.ts` is the composition root: it assembles modules and exports the `App` type.
- `apps/api/src/app.ts` re-exports that app because Vercel detects Elysia through a `src/app.ts` entry point; `apps/api/src/main.ts` only starts the server with `listen`, which Vercel does not support.
- The Eden client imports only the `App` type, never a server entry point.

## Strict architecture

The backend applies Clean Architecture and DDD literally. Every bounded context under `packages/api-contract/src/modules/` has the same layers:

| Layer             | May import                     | Must not import                                    |
| ----------------- | ------------------------------ | -------------------------------------------------- |
| `domain/`         | nothing external               | any other layer, any framework                     |
| `application/`    | domain types and ports         | adapters, controllers, Elysia, Prisma, Better Auth |
| `infrastructure/` | domain and application         | `interface/`                                       |
| `interface/`      | application and Elysia         | business rules                                     |
| `index.ts`        | all layers (composition point) | —                                                  |

`health/` is the golden source (value object, port, use case, adapter, controller, tests). `identity/` owns the domain `Principal` and the `AuthProvider` port; a future Better Auth adapter stays in `identity/infrastructure/` and its HTTP mounting in `interface/`.

Rules are executable: `bun run arch` checks the import graph with dependency-cruiser (`.dependency-cruiser.cjs`), `bun test` runs the architecture tests, and `bun run check` runs the arch check before TypeScript. CI requires the `quality` job on `main`. Agent rules live in `AGENTS.md` and `packages/api-contract/AGENTS.md`.

## Prisma 7

- The schema lives in `apps/api/prisma/schema.prisma` and contains no datasource URL. `apps/api/prisma.config.ts` holds the configuration, and applications use `PrismaPg` when they need a database.
- Generated files live under `apps/api/src/generated` and are ignored by Git. Run `bun run db:generate` before a typecheck on a fresh clone; CI does the same.
- A schema with no model is accepted by Prisma 7.10, which is why the skeleton generates successfully.

See [Database](../operations/database.md) for the local PostgreSQL setup.

## Frontend

- SvelteKit uses `@sveltejs/adapter-vercel` with the `bun1.x` runtime by default; `DEPLOY_TARGET=docker` selects `@sveltejs/adapter-bun` for the container build. The choice lives in `apps/web/vite.config.ts`, as required by SvelteKit 3.
- API calls go through `packages/api-client`, typed from `App`.
- In development the API listens on port 3000 and the web app on port 5173. There is no Vite proxy by default: the browser uses `PUBLIC_API_URL`, which defaults to `http://localhost:3000`.

`PUBLIC_API_URL` is declared static in `apps/web/src/env.ts`, so it is frozen at build time. Changing it requires rebuilding the frontend. See [Configuration](../reference/configuration.md).

## Type flow

```text
schema.prisma -> Prisma client + Prismabox models -> Elysia routes -> App type -> Eden client -> SvelteKit
```

Nothing is generated for the client itself: the type crosses the workspace boundary at compile time.

## Boundaries to preserve

- Application code never mentions a public hostname or a deployment target.
- The only cross-origin concern today is the CORS plugin in `app.ts`, needed on Vercel where the API and web live on different origins.
- Cross-workspace imports must go from an app to a package, never from a package to an app. Biome and the typecheck keep this direction explicit.
