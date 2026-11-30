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

- The API is a modular monolith: **one deployable process**, not one service per module. `packages/api-contract/src/app.ts` is the composition root; it mounts the module surfaces and exports the `App` type. No bounded context starts a server or calls `listen()`.
- One folder per bounded context under `packages/api-contract/src/modules/`. Each context follows clean architecture internally and exposes exactly one `index.ts`; other contexts import only that surface.
- Contexts integrate **in memory** through `index.ts` or published contracts — never HTTP, a queue or a separate database. A published contract is a DTO defined in `interface/` and exported from `index.ts`; domain entities, value objects and application ports never cross the context boundary.
- `identity/` publishes `AuthenticatedPrincipal` from `interface/identity-contract.ts` and mounts Better Auth under `/api/auth/*` from `interface/identity.controller.ts`. Its domain `Principal` and application `AuthProvider` port stay inside the context.
- `mailing/` publishes `sendMail`, `MailRequest`, `MailPurpose` and `MailDeliveryResult` from `interface/`, keeps its `MailSender` port and `MailMessage` value object inside, and selects a fail-closed adapter by default. `MAIL_PROVIDER=console` logs links locally; `MAIL_PROVIDER=smtp` uses a local Mailpit sink. The HTML email body is rendered in `infrastructure/html-mail-template.ts`, so it works with Mailpit and any future provider. It uses email-safe markup — no `<body>`, CSS width, background, border, margin, padding, `display` or `word-break`; the frame is drawn with monospaced characters. Two theme colour fills use the `bgcolor` attribute (pale sage header, olive CTA), a deliberate trade-off that scores about 99.4% in Mailpit's caniemail-based HTML check instead of 100%. Neither sink delivers to real recipients.
- `apps/api/src/app.ts` re-exports that app because Vercel detects Elysia through a `src/app.ts` entry point; `apps/api/src/main.ts` only starts the server with `listen`, which Vercel does not support.
- The Eden client imports only the `App` type, never a server entry point.

## Strategic DDD

Boundaries come before patterns. Each bounded context is classified as **core**, **supporting** or **generic**; full tactical DDD is reserved for core contexts with complex rules. Each context owns its ubiquitous language — the same term can mean something different in another context. Relationships between contexts are recorded in the [context map](context-map.md) and must be explicit: partnership, customer-supplier, conformist, anti-corruption layer, open host service or shared kernel.

## Strict architecture

The backend applies Clean Architecture and DDD literally. Every bounded context under `packages/api-contract/src/modules/` has the same layers:

| Layer             | May import                     | Must not import                                    |
| ----------------- | ------------------------------ | -------------------------------------------------- |
| `domain/`         | nothing external               | any other layer, any framework                     |
| `application/`    | domain types and ports         | adapters, controllers, Elysia, Prisma, Better Auth |
| `infrastructure/` | domain and application         | `interface/`                                       |
| `interface/`      | application and Elysia         | business rules, Prisma, Prismabox, pg              |
| `index.ts`        | all layers (composition point) | —                                                  |

`health/` is the golden source (value object, port, use case, adapter, controller, tests). `identity/` owns the domain `Principal` and the `AuthProvider` port, both kept inside the context. Better Auth is an external system: its instance, Prisma adapter and `AuthProvider` implementation live in `identity/infrastructure/`; `identity/interface/` mounts its handler under `/api/auth/*` and publishes `AuthenticatedPrincipal`, a DTO mapped from `Principal` by `identity-presenter.ts`. That adapter is an anti-corruption layer: it translates external session types into `Principal` and contains no business rules.

DDD tactics follow the same dependency rule: entities have identity and private state, value objects are immutable without identity, an aggregate root is the only way to modify its children and guards invariants, repository interfaces are declared in `domain/` and implemented in `infrastructure/`, and domain events express side effects of domain changes. Use cases orchestrate one business action; business rules stay in the domain.

Domain entities and value objects never cross the context boundary: `interface/` maps them to DTOs and `application/` returns command/query results, never ORM or framework types. This is a review rule — dependency-cruiser checks imports, not the shape of returned values.

Errors follow the layers: the domain throws on invariant violations, the application returns typed results for expected business failures, and `interface/` maps results and exceptions to HTTP status codes in one place. Infrastructure failures propagate and are logged at the edge.

Rules are executable: `bun run arch` checks the import graph with dependency-cruiser (`.dependency-cruiser.cjs`), `bun test` runs the architecture tests — including modular monolith invariants (every context in the map, no server startup in a module, no internal type re-export from `index.ts`) — and `bun run check` runs the arch check before TypeScript. The `quality` job must be configured as a required check on `main` through GitHub branch protection (manual setup). Agent rules live in `AGENTS.md` and `packages/api-contract/AGENTS.md`.

## Prisma 7

- The schema lives in `apps/api/prisma/schema.prisma` and contains no datasource URL. `apps/api/prisma.config.ts` holds the configuration, and applications use `PrismaPg` when they need a database.
- Generated files live under `packages/api-contract/src/generated` and are ignored by Git, so infrastructure adapters can import them without a package depending on an app. The schema stays in `apps/api/prisma`. Run `bun run db:generate` before a typecheck on a fresh clone; CI does the same.
- The schema defines the Better Auth models, and Prisma 7.10 generates the client and Prismabox models from them.

See [Database](../operations/database.md) for the local PostgreSQL setup.

## Frontend

- SvelteKit uses `@sveltejs/adapter-vercel` with the `bun1.x` runtime by default; `DEPLOY_TARGET=docker` selects `@sveltejs/adapter-bun` for the container build. The choice lives in `apps/web/vite.config.ts`, as required by SvelteKit 3.
- API calls go through `packages/api-client`, typed from `App`.
- In development the API listens on port 3000 and the web app on port 5173. There is no Vite proxy by default: the browser uses `PUBLIC_API_URL`, which defaults to `http://localhost:3000`.
- The web app has public account pages at `/login`, `/register`, `/forgot-password` and `/reset-password`. `apps/web/src/lib/auth-client.ts` is the Better Auth Svelte client; the API owns the auth instance and the session cookie.
- Email verification is required in development (`REQUIRE_EMAIL_VERIFICATION=true`) and disabled in production until a real provider is verified. A sign-up passes `callbackURL` from the browser origin so the verification link returns to the web app. Password reset sends `redirectTo` to `/reset-password`.
- `apps/web/src/hooks.server.ts` requires a Better Auth session on every route except the public pages `/login`, `/register`, `/forgot-password` and `/reset-password`. It forwards the browser's cookies to `${PUBLIC_API_URL}/api/auth/get-session` and redirects anonymous requests to `/login?next=…`.
- Authenticated routes live in the `(app)` route group and share `AppNavbar`; `src/routes/+error.svelte` renders errors. Shared styles live in `src/lib/styles/theme.css`.
- UI components follow Atomic Design under `src/lib/components/atoms`, `molecules` and `organisms`; reusable page templates live in `src/lib/templates`. Import them through `#lib`, not `$lib`.

`PUBLIC_API_URL` is declared static in `apps/web/src/env.ts`, so it is frozen at build time. Changing it requires rebuilding the frontend. See [Configuration](../reference/configuration.md).

## Type flow

```text
schema.prisma -> Prisma client + Prismabox models -> Elysia routes -> App type -> Eden client -> SvelteKit
```

Nothing is generated for the client itself: the type crosses the workspace boundary at compile time.

## Boundaries to preserve

- The proxy-independent deployment contract is documented in [Deployment](../operations/deployment.md); no module depends on Caddy, Docker or Vercel.
- Application code never mentions a public hostname or a deployment target.
- The only cross-origin concern today is the CORS plugin in `app.ts`, needed on Vercel where the API and web live on different origins.
- Cross-workspace imports must go from an app to a package, never from a package to an app. Biome and the typecheck keep this direction explicit.
