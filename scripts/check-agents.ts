import { readdirSync } from "node:fs";
import { join } from "node:path";

const agentsDirectory = join(import.meta.dir, "..", ".opencode", "agents");
const files = readdirSync(agentsDirectory)
  .filter((file) => file.endsWith(".md"))
  .sort();

const violations: string[] = [];

function fail(file: string, message: string, fix: string): void {
  violations.push(`.violation: ${file} — ${message} — ${fix}`);
}

type Permission = {
  action?: unknown;
  resource?: unknown;
  effect?: unknown;
};

function hasRule(
  permissions: Permission[],
  action: string,
  resource: string,
  effect: string,
): boolean {
  return permissions.some(
    (permission) =>
      permission?.action === action &&
      permission?.resource === resource &&
      permission?.effect === effect,
  );
}

const allowedFields = new Set([
  "description",
  "mode",
  "model",
  "system",
  "permissions",
  "steps",
  "hidden",
  "disabled",
  "request",
  "color",
]);

const legacyFields = [
  "temperature",
  "top_p",
  "prompt",
  "permission",
  "tools",
  "disable",
  "maxTurns",
];

const readOnlyAgents = new Set([
  "ddd-architect.md",
  "architecture-reviewer.md",
  "test-guardian.md",
  "docs-advisor.md",
]);

const buildDenies = [
  "git commit --no-verify*",
  "git commit -n*",
  "*SKIP_SIMPLE_GIT_HOOKS*",
  "*core.hooksPath*",
  "git push --force*",
  "git merge --ff-only*",
  "git merge --ff*",
];

const builderShellAllows = ["bun run arch*", "bun run check*", "bun test*", "bun run format*"];

for (const file of files) {
  const text = await Bun.file(join(agentsDirectory, file)).text();
  const frontmatterMatch = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);

  if (!frontmatterMatch) {
    fail(file, "frontmatter is missing", "add a --- delimited YAML block");
    continue;
  }

  let frontmatter: Record<string, unknown>;

  try {
    frontmatter = Bun.YAML.parse(frontmatterMatch[1]) as Record<string, unknown>;
  } catch {
    fail(file, "frontmatter is not valid YAML", "fix the YAML syntax");
    continue;
  }

  for (const field of Object.keys(frontmatter)) {
    if (!allowedFields.has(field)) {
      fail(file, `field '${field}' is not allowed`, "remove it from the frontmatter");
    }
  }

  for (const field of legacyFields) {
    if (field in frontmatter) {
      fail(file, `legacy field '${field}' found`, "use the V2 agent fields");
    }
  }

  if (typeof frontmatter.description !== "string" || !frontmatter.description) {
    fail(file, "description is missing", "add a non-empty description");
  }

  if (!["primary", "subagent", "all"].includes(frontmatter.mode as string)) {
    fail(file, "mode is invalid", "use primary, subagent or all");
  }

  if (
    frontmatter.mode === "subagent" &&
    (!Number.isInteger(frontmatter.steps) || (frontmatter.steps as number) < 1)
  ) {
    fail(file, "steps is missing", "add a positive steps limit");
  }

  if (!Array.isArray(frontmatter.permissions) || frontmatter.permissions.length === 0) {
    fail(file, "permissions are missing", "add explicit permission rules");
    continue;
  }

  const permissions = frontmatter.permissions as Permission[];

  if (permissions.every((permission) => permission?.effect !== "deny")) {
    fail(file, "no deny rule", "add at least one effect: deny rule");
  }

  if (readOnlyAgents.has(file)) {
    if (!hasRule(permissions, "edit", "*", "deny")) {
      fail(file, "agent is not read-only", "deny edit on *");
    }
  }

  if (file === "build.md") {
    for (const resource of buildDenies) {
      if (!hasRule(permissions, "shell", resource, "deny")) {
        fail(
          file,
          `deny '${resource}' is missing or was altered`,
          "restore the exact shell deny rule",
        );
      }
    }
  }

  if (file === "module-builder.md") {
    if (!hasRule(permissions, "edit", "packages/api-contract/src/modules/**", "allow")) {
      fail(file, "scoped edit allow is missing", "allow the modules directory only");
    }

    for (const resource of builderShellAllows) {
      if (!hasRule(permissions, "shell", resource, "allow")) {
        fail(file, `shell allow '${resource}' is missing`, "restore the allowlist");
      }
    }
  }
}

if (violations.length > 0) {
  console.error(violations.join("\n"));
  console.error(`agents:check failed: ${violations.length} violation(s)`);
  process.exit(1);
}

console.log(`agents:check OK (${files.length} agents)`);
