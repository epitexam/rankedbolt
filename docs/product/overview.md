# Product overview

[Documentation index](../README.md) - [Roadmap](roadmap.md)

rankedbolt is a Bun monorepo organized around a modular backend and a typed frontend. It is a skeleton today: the structure and deployment paths are in place, but no business module has been implemented yet.

## Stack

| Area | Choice |
|---|---|
| Runtime and tooling | Bun only; one `bun.lock`, one `bun install` |
| Backend | Elysia, Prisma ORM 7 with `@prisma/adapter-pg`, Prismabox validation |
| Frontend | SvelteKit 3 with `@sveltejs/adapter-bun` on a VPS, `adapter-vercel` on Vercel |
| Typed client | Eden Treaty from `@elysia/eden`, inferred from the API's `App` type |
| Local database | PostgreSQL 16 in Docker Compose, published on host port 5433 |
| Version policy | Shared catalog in the root `package.json` |

## What exists today

- A composition root in `apps/api/src/app.ts` that assembles the CORS plugin and a single health module.
- A server entry point in `apps/api/src/main.ts` that calls `listen`; Vercel imports the app directly instead.
- A Prisma configuration with no URL in the schema; the connection string comes from `apps/api/.env`.
- An Eden client package that imports only the `App` type from the API.
- A SvelteKit app whose API base URL is a static, build-time variable.
- A VPS deployment example with two systemd units and a Caddyfile, plus a Vercel configuration.
- A GitHub Actions workflow with quality checks and an optional VPS deployment job.

> **Note** - The health module is the only module. It exists to verify the stack, not as a feature.

## What this repository is not

- It is not a finished product. There are no models, use cases or domain modules yet.
- It does not bundle a reverse proxy. Caddy is one documented example; see [Deployment](../operations/deployment.md).
- It does not require a specific deployment method. VPS and Vercel are both documented options.

## Reading order

1. [Getting started](../guides/getting-started.md) to run it locally.
2. [Architecture overview](../architecture/overview.md) for the conventions behind the layout.
3. [Roadmap](roadmap.md) for what comes next.
4. [Deployment](../operations/deployment.md) when it is time to publish it.
