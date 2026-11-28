# Bounded contexts

One folder per bounded context. Every context has the same strict layer structure, regardless of its size:

```text
<context>/
├── domain/          # entities, value objects, aggregates, domain events — depends on nothing
├── application/     # use cases and ports — depends on the domain only
├── infrastructure/  # adapters implementing the ports (Prisma, Better Auth, …)
├── interface/       # Elysia controllers and DTO validation
└── index.ts         # the only public surface and the module's composition point
```

## Dependency rule

```
interface → application → domain
infrastructure → application → domain
index.ts wires the layers
```

- `domain/` never imports anything: no framework, no ORM, no auth library, no HTTP type.
- `application/` imports domain types and its own ports only. No Elysia, Prisma, Prismabox or Better Auth.
- `infrastructure/` implements ports and may use external libraries; it never imports `interface/`.
- `interface/` calls use cases; it contains no business rules.
- Another context may only import this context through `index.ts`, never a layer directly.

`health/` is the golden source: a value object, a port, a use case, an adapter, a controller and tests. Copy it when adding a bounded context.

`identity/` currently owns the domain `Principal` and the `AuthProvider` port. When Better Auth is introduced, its adapter belongs in `identity/infrastructure/` and its HTTP mounting in `interface/`; no auth library type may reach `domain/` or `application/`.

## Enforcement

These rules are executable, not advisory:

- `bun run arch` checks the import graph with dependency-cruiser (`.dependency-cruiser.cjs`).
- `bun run check` runs the arch check before TypeScript.
- `bun test` runs architecture tests in `src/architecture.test.ts` for invariants beyond imports.
- CI runs both through the required `quality` job; see `AGENTS.md` for the agent workflow.
