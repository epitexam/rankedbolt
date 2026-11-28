# Repository layout

[Documentation index](../README.md) - [Architecture overview](../architecture/overview.md)

```text
.
├── README.md                    # Front door
├── package.json                 # Workspaces, catalog and root scripts
├── bun.lock
├── tsconfig.base.json
├── bunfig.toml
├── docker-compose.yml           # Local PostgreSQL only
├── .env.example                 # Root template, copied into apps/api/.env
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── app.ts           # Composition root; exports App and default app
│   │   │   ├── main.ts          # Server entry point; calls listen()
│   │   │   └── modules/health/  # The only module in the skeleton
│   │   ├── prisma.config.ts     # Datasource URL from the environment
│   │   ├── vercel.json
│   │   └── .env                 # Local secrets, not versioned
│   └── web/
│       ├── src/env.ts           # Static PUBLIC_API_URL declaration
│       ├── vite.config.ts       # adapter-bun or adapter-vercel
│       ├── .env.example
│       └── vercel.json
├── packages/
│   └── api-client/              # Eden client typed from App
├── deploy/
│   ├── Caddyfile                # Default reverse-proxy example
│   ├── caddy.env.example        # Domain and upstream variables
│   ├── rankedbolt-api.service
│   └── rankedbolt-web.service
├── docs/                        # This documentation set
└── .github/workflows/ci.yml     # Quality checks and optional VPS deploy
```

## Reading the tree

- `apps/api/src/app.ts` never calls `listen`; that separation is what allows Vercel to import the app and the VPS to run it as a server.
- Generated Prisma and Prismabox files live under `apps/api/src/generated` and are not tracked.
- `deploy/` contains examples, not requirements: the systemd units mention no proxy, and the Caddyfile can be replaced by any proxy following the [deployment contract](../operations/deployment.md).
- `docker-compose.yml` defines only the local database; no proxy is bundled with it.
