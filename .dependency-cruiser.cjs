const fs = require("node:fs");
const path = require("node:path");

const modulesRoot = path.join(__dirname, "packages/api-contract/src/modules");
const modules = fs.existsSync(modulesRoot)
  ? fs
      .readdirSync(modulesRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  : [];

// Each bounded context exposes exactly one public entry point: its index.ts.
const moduleRules = modules.map((module) => {
  const prefix = `^packages/api-contract/src/modules/${module}/`;

  return {
    name: `${module}-public-api-only`,
    comment: `Import the ${module} module through its index.ts, never its internals.`,
    severity: "error",
    from: {
      path: "^packages/api-contract/src/",
      pathNot: prefix,
    },
    to: {
      path: prefix,
      pathNot: `${prefix}index\\.ts$`,
    },
  };
});

const frameworkPackages = "^node_modules/(elysia|@elysia/|better-auth|@prisma/|prismabox|pg)";

module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      from: { path: "^packages/api-contract/src/" },
      to: { circular: true },
    },
    {
      name: "domain-no-outer-layers",
      comment: "The domain depends on nothing: no application, infrastructure or interface code.",
      severity: "error",
      from: { path: "/domain/" },
      to: { path: "/(application|infrastructure|interface)/" },
    },
    {
      name: "domain-no-frameworks",
      comment: "No framework, ORM or auth library may be imported by the domain.",
      severity: "error",
      from: { path: "/domain/" },
      to: { path: frameworkPackages },
    },
    {
      name: "application-no-outer-layers",
      comment: "Use cases depend on domain types and ports, never on adapters or controllers.",
      severity: "error",
      from: { path: "/application/" },
      to: { path: "/(infrastructure|interface)/" },
    },
    {
      name: "application-no-frameworks",
      comment: "Use cases must not import Elysia, Prisma, Prismabox or Better Auth.",
      severity: "error",
      from: { path: "/application/" },
      to: { path: frameworkPackages },
    },
    {
      name: "infrastructure-no-interface",
      comment: "Adapters never import controllers; the dependency points inward only.",
      severity: "error",
      from: { path: "/infrastructure/" },
      to: { path: "/interface/" },
    },
    {
      name: "interface-no-orm",
      comment: "Controllers translate HTTP; persistence stays behind the ports.",
      severity: "error",
      from: { path: "/interface/" },
      to: { path: "^node_modules/(@prisma/|prisma|prismabox|pg)" },
    },
    {
      name: "better-auth-edge-only",
      comment: "Better Auth is an edge adapter: only infrastructure and interface may import it.",
      severity: "error",
      from: {
        path: "^packages/api-contract/src/",
        pathNot: "/(infrastructure|interface)/",
      },
      to: { path: "^node_modules/better-auth" },
    },
    {
      name: "packages-not-to-apps",
      comment: "Dependencies flow from apps to packages, never the other way around.",
      severity: "error",
      from: { path: "^packages/" },
      to: { path: "^apps/" },
    },
    ...moduleRules,
  ],
  options: {
    tsPreCompilationDeps: true,
    doNotFollow: { path: "node_modules" },
    exclude: { path: "^packages/api-contract/src/generated" },
  },
};
