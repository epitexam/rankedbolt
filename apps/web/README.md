# @rankedbolt/web

SvelteKit frontend of the rankedbolt monorepo. It uses `@sveltejs/adapter-bun` by default and `adapter-vercel` when `DEPLOY_TARGET=vercel`.

The Eden client lives in `packages/api-client` and is typed from the `App` type exported by `@rankedbolt/api`. `PUBLIC_API_URL` is a static build-time variable declared in `src/env.ts`.

Documentation:

- [Root README](../../README.md)
- [Documentation index](../../docs/README.md)
- [Getting started](../../docs/guides/getting-started.md)
- [Architecture overview](../../docs/architecture/overview.md)
- [Deployment](../../docs/operations/deployment.md)
