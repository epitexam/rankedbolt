# Roadmap

[Documentation index](../README.md) - [Product overview](overview.md)

The skeleton is intentionally minimal. The work below follows from the conventions in [Architecture overview](../architecture/overview.md).

## Business logic

- [ ] Add Prisma models and the corresponding use cases.
- [ ] Replace the `health` module with real bounded contexts, applying the layer template inside each module.
- [ ] Set up tests and dependency injection between modules.

## Deployment follow-ups

- [ ] Keep the proxy contract documented as the application grows; new modules must not depend on a specific reverse proxy.
- [ ] Re-check `PUBLIC_API_URL` whenever a new client call is added: it is a static build-time value, so a change requires a frontend rebuild.

> **Note** - The VPS deployment job in GitHub Actions is an optional example. It is not a requirement of the application and can be replaced or disabled; see [CI/CD](../operations/ci-cd.md).

## Non-goals for the skeleton stage

- No premature abstraction or framework beyond the catalog-managed dependencies.
- No reverse proxy bundled into the application or its database compose file.
- No second package manager or runtime alongside Bun.
