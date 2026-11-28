# Backend architecture rules

This package owns the Elysia application. The dependency rule is absolute: dependencies point inward.

## Layers

| Layer             | May import                        | Must not import                             |
| ----------------- | --------------------------------- | ------------------------------------------- |
| `domain/`         | nothing external                  | everything outside `domain/`                |
| `application/`    | `domain/`, sibling ports          | `infrastructure/`, `interface/`, frameworks |
| `infrastructure/` | `domain/`, `application/`         | `interface/`                                |
| `interface/`      | `application/`, `domain/`, Elysia | business rules                              |
| `index.ts`        | all layers (composition point)    | nothing                                     |

## Working rules

1. Copy `src/modules/health/` when adding a bounded context: value object → port → use case → adapter → controller → `index.ts` → tests.
2. A use case performs one business action and talks to ports, never to Prisma, Elysia or an auth SDK.
3. Map external types to domain types at the adapter boundary. No `Prisma*`, `BetterAuth*` or Elysia schema type may appear in `domain/` or `application/`.
4. Wire dependencies in the context's `index.ts` or in the application composition root (`apps/api/src/app.ts`). No service locator or global singleton in inner layers.
5. Import another context only through its `index.ts`. Deep imports into its layers are forbidden.
6. Better Auth is an edge adapter: `identity/infrastructure/` implements `AuthProvider`, `interface/` mounts the handler, and `domain/Principal` is the only identity type the core knows.
7. Keep generated Prisma/Prismabox files out of your imports unless you are in an adapter.

## Verify

Run `bun run arch` and `bun run test` after every backend change, then the full `bun run check`. See the root `AGENTS.md` for the definition of done.
