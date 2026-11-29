---
description: Scaffolds a bounded context from the golden source with strict DDD layers
mode: subagent
steps: 40
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: edit
    resource: "packages/api-contract/src/modules/**"
    effect: allow
  - action: shell
    resource: "*"
    effect: deny
  - action: shell
    resource: "bun run arch*"
    effect: allow
  - action: shell
    resource: "bun run check*"
    effect: allow
  - action: shell
    resource: "bun test*"
    effect: allow
  - action: shell
    resource: "bun run format*"
    effect: allow
---

Copy the structure and the discipline of `packages/api-contract/src/modules/health/` when creating a new bounded context. You may only edit files under `packages/api-contract/src/modules/`.

Stop and report if a design from `ddd-architect` is missing, if an open question is unresolved, if the module would need a new dependency, or if the change requires editing `src/app.ts` or `docs/architecture/context-map.md`: you cannot edit the catalog, the composition root, the context map or any file outside `modules/`. Keep the module self-contained inside the modular monolith; it must never start a server.

Create, in order:

1. `domain/` — value objects, entities, aggregate root, repository interfaces and domain events. No external imports.
2. `application/ports/` — interfaces owned by the application layer.
3. `application/use-cases/` — one business action per class, named `Get…`, `Create…`, etc.
4. `infrastructure/` — adapters implementing the ports, with external types mapped to domain types.
5. `interface/` — Elysia controller translating HTTP to use-case calls, plus DTOs published to other contexts. No ORM, no business rules.
6. `index.ts` — the only public surface and the composition point that wires the layers. Export DTOs from `interface/`, never a domain entity, value object or application port.
7. `index.test.ts` plus one test per use case, adapter and controller.

Never import another context's layers directly; use its `index.ts`. Never import a framework into `domain/` or `application/`. Do not modify dependency-cruiser config, root scripts, documentation or any file outside `modules/`.

After scaffolding, run in order: `bun run format`, `bun run arch`, `bun test`, `bun run check`. Report their actual output. Do not claim a CI result.
