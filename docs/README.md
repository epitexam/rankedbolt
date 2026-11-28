# Documentation

[Back to README](../README.md)

This directory is a self-contained documentation set for rankedbolt. It describes the current skeleton, the conventions to follow when the business logic arrives, and the deployment options.

## Start here

| Goal | Read |
|---|---|
| Understand the project's scope | [Overview](product/overview.md) |
| Run it locally | [Getting started](guides/getting-started.md) |
| Understand the workspaces and conventions | [Architecture overview](architecture/overview.md) |
| Prepare a database | [Database](operations/database.md) |
| Deploy to a VPS or Vercel | [Deployment](operations/deployment.md) |
| Understand CI and the optional VPS job | [CI/CD](operations/ci-cd.md) |
| Find an environment variable | [Configuration](reference/configuration.md) |
| Navigate the tree | [Repository layout](reference/repository-layout.md) |

## Product

- [Overview](product/overview.md) - stack, scope and what exists today.
- [Roadmap](product/roadmap.md) - what remains to be built.

## Architecture

- [Overview](architecture/overview.md) - monorepo layout, backend layers, frontend and typed client.

## Guides

- [Getting started](guides/getting-started.md) - local setup and the command reference.

## Operations

- [Deployment](operations/deployment.md) - the proxy-independent contract, the Caddy default, alternatives, and Vercel.
- [CI/CD](operations/ci-cd.md) - GitHub Actions quality checks and the optional VPS deployment job.
- [Database](operations/database.md) - PostgreSQL on port 5433, migrations, seed and Studio.

## Reference

- [Configuration](reference/configuration.md) - environment variables by workspace and target.
- [Repository layout](reference/repository-layout.md) - annotated source tree.
