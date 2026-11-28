# @rankedbolt/web

SvelteKit frontend of the rankedbolt monorepo. It uses `@sveltejs/adapter-vercel` with the `bun1.x` runtime by default; `DEPLOY_TARGET=docker` selects `@sveltejs/adapter-bun` for container builds.

The Eden client lives in `packages/api-client` and is typed from the `App` type exported by `@rankedbolt/api-contract`. `PUBLIC_API_URL` is a static build-time variable declared in `src/env.ts`.

Documentation:

- [Root README](../../README.md)
- [Documentation index](../../docs/README.md)
- [Getting started](../../docs/guides/getting-started.md)
- [Architecture overview](../../docs/architecture/overview.md)
- [Deployment](../../docs/operations/deployment.md)
