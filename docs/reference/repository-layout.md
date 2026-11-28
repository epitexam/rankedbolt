# Repository layout

[Documentation index](../README.md) - [Architecture overview](../architecture/overview.md)

```text
.
├── README.md                    # Front door
├── package.json                 # Workspaces, catalog and root scripts
├── biome.json                   # Lint and format rules
├── bun.lock
├── tsconfig.base.json
├── bunfig.toml
├── Dockerfile                   # Multi-stage: deps, build, migrate, api, web
├── .dockerignore
├── docker-compose.yml           # PostgreSQL, migrate, api and web services
├── docker-compose.caddy.yml     # Optional overlay: Caddy on a single origin
├── .env.example                 # Root template, copied into apps/api/.env
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── app.ts           # Vercel entry point; re-exports the contract app
│   │   │   ├── main.ts          # Server entry point; calls listen()
│   │   │   └── generated/       # Prisma and Prismabox output, not tracked
│   │   ├── prisma/              # Schema, migrations and seed
│   │   ├── prisma.config.ts     # Datasource URL from the environment
│   │   ├── vercel.json
│   │   └── .env                 # Local secrets, not versioned
│   └── web/
│       ├── src/env.ts           # Static PUBLIC_API_URL declaration
│       ├── vite.config.ts       # adapter-vercel or adapter-bun (DEPLOY_TARGET)
│       ├── .env.example
│       └── vercel.json
├── packages/
│   ├── api-contract/            # Elysia app, modules and the App type
│   │   └── src/
│   │       ├── app.ts           # Composition root; exports App and default app
│   │       └── modules/health/  # The only module in the skeleton
│   └── api-client/              # Eden client typed from App
├── deploy/                      # Optional Caddy overlay assets
│   ├── Caddyfile                # Same-origin /api routing
│   └── caddy.env.example        # Domain and upstream overrides
├── docs/                        # This documentation set
└── .github/
    ├── dependabot.yml           # Weekly GitHub Actions updates
    └── workflows/ci.yml         # Quality checks
```

## Reading the tree

- `packages/api-contract/src/app.ts` never calls `listen`; `apps/api/src/app.ts` re-exports it for Vercel's entrypoint detection while `main.ts` runs it as a local server.
- Generated Prisma and Prismabox files live under `apps/api/src/generated` and are not tracked.
- Dependencies go from apps to packages: `api` and `api-client` both depend on `api-contract`, and `web` depends on `api-client`.
- `docker-compose.yml` runs PostgreSQL, a one-shot `migrate` service, the API and the web app; `docker-compose.caddy.yml` is an optional overlay that puts Caddy in front of them. `db:up`/`db:down` target only PostgreSQL.
