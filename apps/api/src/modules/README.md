# Gabarit d'un module (DDD + clean architecture)

Chaque module représente un **bounded context**. Il n'est jamais importé directement
depuis un autre module : il n'expose que son `index.ts` (instance Elysia et/ou contrats
publics), assemblé dans `src/app.ts`.

```
modules/
└── <module>/
    ├── index.ts          # point d'entrée public (controller Elysia)
    ├── domain/           # entités, value objects, règles métier (pur, sans framework)
    ├── application/      # use cases, ports (interfaces)
    ├── infrastructure/   # adaptateurs : Prisma, etc.
    └── interface/        # DTO / validation HTTP
```

Règles de dépendance : `domain` ← `application` ← `infrastructure` / `interface`.
Le domaine ne dépend de rien. Ce squelette ne contient pour l'instant que le module
`health`, sans couches métier.
