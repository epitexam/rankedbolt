# Context map

[Architecture overview](overview.md) - living document. Keep it small and current: update it when ownership, a contract or a dependency direction changes.

| Context    | Subdomain type | Relationship      | Direction                   | Translation                                                                                                                                                                      |
| ---------- | -------------- | ----------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `health`   | supporting     | standalone        | —                           | none                                                                                                                                                                             |
| `identity` | generic        | Open Host Service | upstream for other contexts | ACL in `identity/infrastructure` for Better Auth; `AuthenticatedPrincipal` DTO published from `identity/interface`; ACL in consumers for identity                                |
| `mailing`  | generic        | Open Host Service | upstream for identity       | ACL in `identity/infrastructure` maps Better Auth args to `MailRequest`; `MailRequest`, `MailPurpose`, `MailDeliveryResult` and `sendMail` are published from `mailing/index.ts` |

`identity` is also **downstream of an external system**: Better Auth owns `/api/auth/*` and its own persistence. The adapter in `identity/infrastructure/better-auth/` translates `session.user` into the domain `Principal`, so no auth library type enters `application/` or `domain/`.

`identity` is **downstream of `mailing`** for transactional email: its Better Auth callbacks supply a recipient, a purpose and a link, without forwarding the separate token argument. The Better Auth link itself carries the one-time token and is passed as `link`; `mailing` never stores or logs it in production. `mailing` never sees identity's `Principal`. Delivery is fire-and-forget so Auth responses are not delayed.

`health/` uses the full layered template as the golden source for agents, not because health is the core domain. Its classification is supporting.

## Rules

1. **Strategic first**: classify a new context as core, supporting or generic before choosing tactical patterns.
2. **Selective tactics**: reserve full tactical DDD for core subdomains with complex rules. Supporting contexts may use simpler models; generic contexts are candidates for CRUD or off-the-shelf solutions.
3. **One word, many meanings**: each context owns its ubiquitous language. The same term can mean different things in another context; never share a single model across contexts.
4. **Explicit relationships**: every pair of communicating contexts declares a relationship — partnership, customer-supplier, conformist, anti-corruption layer, open host service or shared kernel.
5. **Living map**: a shared kernel couples release schedules; prefer published contracts. Revisit the map when code or integration exposes a boundary mismatch.
6. **Modular monolith**: contexts integrate in memory through `index.ts` or a published DTO from `interface/`. No HTTP call, queue or separate database is introduced between contexts; a module never starts a server.
7. **Published language**: a context exports DTOs from its `index.ts`, never a domain entity, value object or application port. Consumers translate the DTO with their own ACL.

See [Strategic vs Tactical DDD](https://milanjovanovic.tech/blog/strategic-vs-tactical-ddd) and [Context Mapping in DDD](https://milanjovanovic.tech/blog/context-mapping-ddd) for the vocabulary.
