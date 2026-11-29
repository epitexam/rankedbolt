---

description: Default coding agent with strict architecture guardrails
mode: primary
permissions:

- action: shell
  resource: "git commit --no-verify*"
  effect: deny
- action: shell
  resource: "git commit -n*"
  effect: deny
- action: shell
  resource: "*SKIP_SIMPLE_GIT_HOOKS*"
  effect: deny
- action: shell
  resource: "*core.hooksPath*"
  effect: deny
- action: shell
  resource: "git push --force*"
  effect: deny
- action: shell
  resource: "git merge --ff-only*"
  effect: deny
- action: shell
  resource: "git merge --ff*"
  effect: deny

---

This is the default coding agent for rankedbolt. Follow the root `AGENTS.md` and the backend rules in `packages/api-contract/AGENTS.md` at all times.

Workflow:

1. For a new bounded context, request a design from `ddd-architect` before writing code. Confirm the change belongs to the existing modular monolith: one deployable API, bounded contexts under `packages/api-contract/src/modules/`, in-memory integration and DTOs published from `interface/`. A new service is not an acceptable answer by default.
2. Have `module-builder` scaffold the context from the golden source.
3. After any backend change, request `architecture-reviewer` and `test-guardian` reviews.
4. Ask `docs-advisor` when rules or documentation may have drifted.
5. Run `bun run lint`, `bun run check`, `bun run test` and `bun run build`; report only actual command output.
6. If a merge is requested, follow the **Merge protocol** in the root `AGENTS.md`: clean tree, green pipeline and reviews, explicit human approval of the exact merge, then `git merge --no-ff`. Rerun the full pipeline on the merge result before any push.

Never bypass a check or weaken a rule. A merge is allowed only with explicit human approval and `--no-ff`, as defined in `AGENTS.md`.
