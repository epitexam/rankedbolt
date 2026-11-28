# CI/CD

[Documentation index](../README.md) - [Deployment](deployment.md)

The repository has one GitHub Actions workflow, `.github/workflows/ci.yml`, with two jobs. It runs on pushes to `main` and on pull requests, with concurrency cancellation per reference.

## Quality job

Runs on every push and pull request:

1. Checkout and Bun setup through `oven-sh/setup-bun@v2`.
2. Restore the package cache from `bun pm cache`; the cache from `setup-bun` only covers the Bun binary.
3. `bun ci` to install from the lockfile.
4. `bun run db:generate`, because the generated Prisma client is gitignored and typechecking needs it.
5. `bun run check` and `bun run test`.
6. `bun run build` for the Bun adapter, then a second web build with `DEPLOY_TARGET=vercel`.

The Bun version is pinned by the `packageManager` field in the root `package.json` and read by the setup action.

## VPS job

The `deploy-vps` job runs only on pushes to `main`, after `quality` succeeds. It connects over SSH, then:

```bash
cd /srv/rankedbolt
git pull --ff-only
bun ci
bun run db:generate
PUBLIC_API_URL=/api bun run --filter @rankedbolt/web build
bun run --filter @rankedbolt/api build
sudo systemctl restart rankedbolt-api rankedbolt-web
```

> **Note** - This job is **an example for one specific setup**: a VPS with the repository at `/srv/rankedbolt`, systemd units named `rankedbolt-api` and `rankedbolt-web`, and a same-origin `/api` prefix. It is not part of the application contract and can be disabled, replaced or adapted for another deployment method. See [Deployment](deployment.md).

Repository secrets:

| Secret | Role |
|---|---|
| `VPS_HOST` | Server address |
| `VPS_USER` | SSH user, with repository pull access and passwordless sudo for `systemctl` |
| `VPS_SSH_KEY` | Private SSH key |
| `VPS_PORT` | SSH port, optional and 22 by default |

The VPS must already have `apps/api/.env` in place, since env files are not versioned.

## Vercel

Vercel is deployed by its own Git integration with two projects connected to the repository. Branch protection on GitHub should require the `quality` job to pass on `main`.

## Local equivalents

```bash
bun ci
bun run db:generate
bun run check
bun run test
bun run build
DEPLOY_TARGET=vercel bun run --filter @rankedbolt/web build
```
