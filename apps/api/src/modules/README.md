# Module template (DDD and clean architecture)

Each module represents a **bounded context**. It is never imported directly from another module: it exposes only its `index.ts` (an Elysia instance and/or public contracts), assembled in `src/app.ts`.

```text
modules/
└── <module>/
    ├── index.ts          # Public entry point (Elysia controller)
    ├── domain/           # Entities, value objects, business rules (pure, no framework)
    ├── application/      # Use cases and ports (interfaces)
    ├── infrastructure/   # Adapters: Prisma, etc.
    └── interface/        # DTOs and HTTP validation
```

Dependency rule: `domain` <- `application` <- `infrastructure` / `interface`. The domain depends on nothing. This skeleton currently contains only the `health` module, without business layers.
