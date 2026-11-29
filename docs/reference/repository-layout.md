# Repository layout

[Documentation index](../README.md) - [Architecture overview](../architecture/overview.md)

```text
.
├── README.md                    # Front door
├── AGENTS.md                    # Rules for coding agents
├── .opencode/agents/            # Project agent definitions
│   ├── build.md                 # Guarded default coding agent
│   ├── ddd-architect.md         # Read-only domain designer
│   ├── module-builder.md        # Scaffolds contexts from the golden source
│   ├── architecture-reviewer.md # Read-only DDD/Clean reviewer
│   ├── test-guardian.md         # Read-only test coverage reviewer
│   └── docs-advisor.md          # Read-only documentation drift advisor
├── package.json                 # Workspaces, catalog and root scripts
├── biome.json                   # Lint and format rules
├── .dependency-cruiser.cjs      # Executable architecture rules
├── scripts/check-agents.ts      # Validates agent definitions
├── bun.lock
├── tsconfig.base.json
├── bunfig.toml
├── opencode.jsonc                # Context7 MCP server for current library docs
├── Dockerfile                   # Multi-stage: deps, build, migrate, api, web
├── .dockerignore
├── docker-compose.dev.yml       # Dev context: PostgreSQL only
├── docker-compose.mail.yml      # Dev overlay: local Mailpit SMTP sink
├── docker-compose.yml           # Full stack: PostgreSQL, migrate, api and web
├── docker-compose.caddy.yml     # Optional overlay: Caddy on a single origin
├── .env.example                 # Template for the root .env and apps/api/.env
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── app.ts           # Vercel entry point; re-exports the contract app
│   │   │   └── main.ts          # Server entry point; calls listen()
│   │   ├── prisma/              # Schema, migrations and seed
│   │   ├── prisma.config.ts     # Datasource URL from the environment
│   │   ├── vercel.json
│   │   └── .env                 # Local secrets, not versioned
│   └── web/
│       ├── src/
│       │   ├── app.html         # Google Fonts links and SvelteKit head/body
│       │   ├── hooks.server.ts  # Session check; redirects to /login outside the public pages
│       │   ├── env.ts           # Static PUBLIC_API_URL declaration
│       │   ├── routes/
│       │   │   ├── +layout.svelte      # Loads theme.css and the favicon
│       │   │   ├── +error.svelte       # Error page
│       │   │   ├── (app)/
│       │   │   │   ├── +layout.svelte  # Authenticated shell with AppNavbar
│       │   │   │   └── +page.svelte    # Health status, requires a session
│       │   │   ├── login/+page.svelte            # Public sign-in + resend verification
│       │   │   ├── register/+page.svelte         # Public sign-up
│       │   │   ├── forgot-password/+page.svelte # Public reset request
│       │   │   └── reset-password/+page.svelte  # Public new-password form
│       │   └── lib/
│       │       ├── auth-client.ts    # Better Auth Svelte client
│       │       ├── styles/theme.css  # Shared design tokens
│       │       ├── assets/favicon.svg
│       │       ├── components/
│       │       │   ├── atoms/       # Button, Input, Icon and other primitives
│       │       │   ├── molecules/   # FormField, PasswordField, NavLink, BrandHeader
│       │       │   └── organisms/   # LoginForm, RegisterForm, ForgotPasswordForm, ResetPasswordForm, AppNavbar
│       │       └── templates/       # AuthTemplate page template
│       ├── vite.config.ts       # adapter-vercel or adapter-bun (DEPLOY_TARGET)
│       ├── .env.example
│       └── vercel.json
├── packages/
│   ├── api-contract/            # Elysia app, modules and the App type
│   │   ├── AGENTS.md            # Backend layer rules
│   │   └── src/
│   │       ├── app.ts           # Composition root; exports App and default app
│   │       ├── architecture.test.ts  # Invariants beyond the import graph
│   │       ├── generated/       # Prisma and Prismabox output, not tracked
│   │       └── modules/
│   │           ├── health/      # Golden source: domain/application/infrastructure/interface
│   │           ├── identity/    # Principal, AuthProvider port, Better Auth ACL and published DTO
│   │           └── mailing/     # MailSender port, SendMail use case, console/SMTP/unconfigured adapters
│   └── api-client/              # Eden client typed from App
├── deploy/                      # Optional Caddy overlay assets
│   ├── Caddyfile                # Same-origin /api routing
│   └── caddy.env.example        # Domain and upstream overrides
├── docs/                        # This documentation set
│   ├── architecture/context-map.md # Bounded-context relationships
│   └── guides/agent-workflow.md # Agent roster and review sequence
└── .github/
    ├── dependabot.yml           # Weekly GitHub Actions updates
    └── workflows/ci.yml         # Quality checks
```

## Reading the tree

- `packages/api-contract/src/app.ts` never calls `listen`; `apps/api/src/app.ts` re-exports it for Vercel's entrypoint detection while `main.ts` runs it as a local server.
- `apps/web/src/hooks.server.ts` protects every route except the public pages `/login`, `/register`, `/forgot-password` and `/reset-password`; `(app)` is the authenticated route group. The API owns authentication; the web app only forwards cookies to it.
- The API is a modular monolith: one deployable, one folder per bounded context under `packages/api-contract/src/modules/`, each exposing only `index.ts`.
- Each bounded context is strictly layered; `health/` is the example to copy and `identity/` holds the auth port so no auth library reaches the core. `identity/interface/` publishes the `AuthenticatedPrincipal` DTO; the domain `Principal` stays inside the context.
- `bun run arch` and the architecture tests enforce those layers; `bun run check` runs the arch check first and CI requires it.
- `simple-git-hooks` is configured in `package.json` (`pre-commit`: `arch` + `lint`) and installed by the `prepare` script; there is no separate hook directory.
- Generated Prisma and Prismabox files live under `packages/api-contract/src/generated` and are not tracked. The schema and CLI stay in `apps/api/prisma`.
- Dependencies go from apps to packages: `api` and `api-client` both depend on `api-contract`, and `web` depends on `api-client`.
- `docker-compose.dev.yml` contains only PostgreSQL for `bun run db:up`/`db:down` and uses project `rankedbolt-dev`; `docker-compose.yml` is the full-stack context (`stack:up`/`stack:down`); `docker-compose.caddy.yml` is an optional overlay. Both PostgreSQL definitions share the named volume, so the data is the same, but both publish port 5433 and are alternative contexts, not concurrent services.
