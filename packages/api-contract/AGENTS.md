# Backend architecture rules

This package owns the Elysia application. The dependency rule is absolute: dependencies point inward.

## Strategic first

Classify a new bounded context as **core**, **supporting** or **generic** before choosing tactical patterns. Reserve full tactical DDD for core contexts with complex rules; simpler contexts may use a thinner model. Each context owns its ubiquitous language: the same word can mean something different elsewhere. Record every relationship between contexts in [`docs/architecture/context-map.md`](../../docs/architecture/context-map.md).

## Layers

| Layer             | May import                        | Must not import                             |
| ----------------- | --------------------------------- | ------------------------------------------- |
| `domain/`         | nothing external                  | everything outside `domain/`                |
| `application/`    | `domain/`, sibling ports          | `infrastructure/`, `interface/`, frameworks |
| `infrastructure/` | `domain/`, `application/`         | `interface/`                                |
| `interface/`      | `application/`, `domain/`, Elysia | business rules, Prisma, Prismabox, pg       |
| `index.ts`        | all layers (composition point)    | nothing                                     |

## DDD tactics

- An **entity** has identity and private state; a **value object** is immutable and has no identity.
- An **aggregate** groups entities and value objects with transactional consistency. The **aggregate root** is the only way to modify its children and guards their invariants.
- Business rules and invariant checks live in the domain. A use case orchestrates; it does not implement business rules.
- **Repository interfaces are declared in `domain/`** and implemented in `infrastructure/`, never the reverse.
- **Domain events** express side effects of domain changes and are domain types.
- An adapter translating an external provider is an **anti-corruption layer**: it maps external types to domain types and contains no business rules. This is what `identity/infrastructure/` does for Better Auth.
- Use **ubiquitous language** for names: use cases are named `Get…`, `Create…`, `Cancel…`, not `HandleXxx`.

## Boundaries

- Domain entities and value objects **never cross the context boundary**. `interface/` maps them to DTOs; `application/` returns command/query results, never ORM, framework or domain-internal types.
- Persistence and auth types are translated at the adapter boundary in **both directions**.
- This mapping is a review rule: dependency-cruiser checks imports, not the shape of returned values.

## Errors

- `domain/`: throw a domain error when an invariant is violated (invalid state or transition).
- `application/`: return a typed result for expected business failures (not-found, conflict, forbidden). Validation failures are results, not exceptions.
- `infrastructure/`: let infrastructure exceptions propagate; do not convert them into business errors.
- `interface/`: map results and exceptions to HTTP status codes in one place. Never expose internal details in production.

Rule of thumb: expected failures → typed result; programming errors → exceptions; infrastructure failures → exceptions.

## Correct and incorrect

```ts
// WRONG: a business rule inside the controller.
new Elysia().post("/orders", ({ body }) => {
  if (body.items.length === 0) throw new Error("empty order");
  return orderRepository.create(body); // ORM type leaks into the edge
});

// RIGHT: the controller only translates; the use case orchestrates;
// the aggregate root guards the invariant.
new Elysia().post("/orders", ({ body }) => createOrder.execute(toCommand(body)));
```

## Working rules

1. Copy `src/modules/health/` when adding a bounded context: value object → port → use case → adapter → controller → `index.ts` → tests.
2. A use case performs one business action and talks to ports, never to Prisma, Elysia or an auth SDK.
3. Map external types to domain types at the adapter boundary. No `Prisma*`, `BetterAuth*` or Elysia schema type may appear in `domain/` or `application/`.
4. Wire dependencies in the context's `index.ts` or in the application composition root (`apps/api/src/app.ts`). No service locator or global singleton in inner layers.
5. Import another context only through its `index.ts`. Deep imports into its layers are forbidden.
6. Better Auth is an edge adapter: `identity/infrastructure/` implements `AuthProvider`, `interface/` mounts the handler, and `domain/Principal` is the only identity type the core knows.
7. Keep generated Prisma/Prismabox files out of your imports unless you are in an adapter.
8. Add one test per use case, adapter and controller, plus the architecture tests.

## Verify

Run `bun run arch` and `bun run test` after every backend change, then the full `bun run check`. See the root `AGENTS.md` for the decision precedence and the definition of done.
