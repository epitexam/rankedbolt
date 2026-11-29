# Documentation

[Back to README](../README.md)

This directory is a self-contained documentation set for rankedbolt. It describes the current skeleton, the frontend authentication and UI conventions, the conventions to follow when the business logic arrives, and how to deploy it with Docker or Vercel.

## Start here

| Goal                                       | Read                                                |
| ------------------------------------------ | --------------------------------------------------- |
| Understand the project's scope             | [Overview](product/overview.md)                     |
| Run it locally                             | [Getting started](guides/getting-started.md)        |
| Understand the workspaces and conventions  | [Architecture overview](architecture/overview.md)   |
| Map the bounded-context relationships      | [Context map](architecture/context-map.md)          |
| Follow the strict agent/architecture rules | [AGENTS.md](../AGENTS.md)                           |
| Work with the project agents               | [Agent workflow](guides/agent-workflow.md)          |
| Prepare a database                         | [Database](operations/database.md)                  |
| Deploy to Vercel or Docker                 | [Deployment](operations/deployment.md)              |
| Understand CI                              | [CI/CD](operations/ci-cd.md)                        |
| Find an environment variable               | [Configuration](reference/configuration.md)         |
| Navigate the tree                          | [Repository layout](reference/repository-layout.md) |

## Product

- [Overview](product/overview.md) - stack, scope and what exists today.
- [Roadmap](product/roadmap.md) - what remains to be built.

## Architecture

- [Overview](architecture/overview.md) - monorepo layout, backend layers, frontend and typed client.
- [Context map](architecture/context-map.md) - subdomain classification and relationships between contexts.

## Guides

- [Getting started](guides/getting-started.md) - local setup and the command reference.
- [Agent workflow](guides/agent-workflow.md) - the design → scaffold → review → tests sequence.

## Operations

- [Deployment](operations/deployment.md) - Docker images, Vercel projects and environment variables.
- [CI/CD](operations/ci-cd.md) - GitHub Actions quality checks.
- [Database](operations/database.md) - PostgreSQL on port 5433, migrations, seed and Studio.

## Reference

- [Configuration](reference/configuration.md) - environment variables by target.
- [Repository layout](reference/repository-layout.md) - annotated source tree.
