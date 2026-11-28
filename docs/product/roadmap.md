# Roadmap

[Documentation index](../README.md) - [Product overview](overview.md)

The skeleton is intentionally minimal. The work below follows from the conventions in [Architecture overview](../architecture/overview.md).

## Business logic

- [ ] Add Prisma models and the corresponding use cases.
- [ ] Replace the `health` module with real bounded contexts, applying the layer template inside each module.
- [ ] Set up tests and dependency injection between modules.

## Deployment follow-ups

- [ ] Re-check `PUBLIC_API_URL` whenever a new client call is added: it is a static build-time value, so a change requires a frontend rebuild.
- [ ] Keep the API and web projects on the same Bun version when upgrading the runtime.

## Non-goals for the skeleton stage

- No premature abstraction or framework beyond the catalog-managed dependencies.
- No reverse proxy bundled in the repository; it is needed only for a same-origin `/api` setup.
- No second package manager or runtime alongside Bun.
