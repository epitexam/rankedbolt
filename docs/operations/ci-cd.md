# CI/CD

[Documentation index](../README.md) - [Deployment](deployment.md)

The repository has one GitHub Actions workflow, `.github/workflows/ci.yml`, with a single `quality` job. It runs on pushes to `main` and on pull requests, with concurrency cancellation per reference. The `GITHUB_TOKEN` is limited to `contents: read`.

## Quality job

1. Checkout with `actions/checkout@v7.0.1` and Bun setup with `oven-sh/setup-bun@v2`.
2. Restore the package cache from `bun pm cache`; the cache from `setup-bun` only covers the Bun binary.
3. `bun ci` to install from the lockfile.
4. `bun run lint` for Biome lint and formatting.
5. `bun run db:generate`, because the generated Prisma client is gitignored and typechecking needs it.
6. `bun run check`, which first runs `bun run arch` (dependency-cruiser) and `bun run agents:check` (agent definition guardrails) before typechecking, and `bun run test`, which includes the architecture tests.
7. `bun run build` for the API and the web app.
8. `docker build` for the `api` and `web` targets, with `PUBLIC_API_URL=http://localhost:3000` for the web image.

Locally, a `simple-git-hooks` pre-commit hook (configured in `package.json` and installed by `prepare`) runs `bun run arch` and `bun run lint`, so the same rules also block a commit. It is a zero-dependency JavaScript manager that works with Bun without a postinstall allowlist. CI is the authority once `quality` is configured as a required check on `main` (GitHub branch protection, manual setup). Its result comes from the pipeline, not from an agent's report.

The Bun version is pinned by the `packageManager` field in the root `package.json` and read by the setup action. `.github/dependabot.yml` checks for new action versions weekly; `actions/checkout` and `actions/cache` are tracked at versions that run on Node 24, which is the only runtime available on current GitHub runners.

## Vercel

Vercel deploys through its own Git integration with the two projects described in [Deployment](deployment.md). No repository secret is needed for deployment.

## Local equivalents

```bash
bun ci
bun run lint
bun run db:generate
bun run check
bun run test
bun run build
```
