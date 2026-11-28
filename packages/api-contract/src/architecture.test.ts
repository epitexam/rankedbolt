import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const source = new URL(".", import.meta.url).pathname;
const modules = join(source, "modules");

function typescriptFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = join(directory, entry);

    return statSync(fullPath).isDirectory()
      ? typescriptFiles(fullPath)
      : entry.endsWith(".ts")
        ? [fullPath]
        : [];
  });
}

const forbiddenImport =
  /\bfrom\s+["'](?:elysia|@elysia\/[^"']*|@prisma\/[^"']*|prisma|prismabox|better-auth|pg)(?:["'])/;

describe("architecture", () => {
  it("gives every bounded context the strict layer layout", () => {
    for (const context of readdirSync(modules, { withFileTypes: true })) {
      if (!context.isDirectory()) continue;

      const contextPath = join(modules, context.name);

      for (const layer of ["domain", "application", "infrastructure", "interface", "index.ts"]) {
        expect(
          readdirSync(contextPath).includes(layer),
          `${context.name} must expose ${layer}`,
        ).toBe(true);
      }
    }
  });

  it("keeps frameworks out of domain and application layers", () => {
    for (const context of readdirSync(modules, { withFileTypes: true })) {
      if (!context.isDirectory()) continue;

      for (const layer of ["domain", "application"]) {
        const layerPath = join(modules, context.name, layer);

        for (const file of typescriptFiles(layerPath)) {
          expect(
            forbiddenImport.test(readFileSync(file, "utf8")),
            `${file} imports a framework`,
          ).toBe(false);
        }
      }
    }
  });

  it("keeps ORM libraries out of interface adapters", () => {
    const ormImport = /\bfrom\s+["'](?:@prisma\/[^"']*|prisma|prismabox|pg)(?:["'])/;

    for (const context of readdirSync(modules, { withFileTypes: true })) {
      if (!context.isDirectory()) continue;

      const interfacePath = join(modules, context.name, "interface");

      for (const file of typescriptFiles(interfacePath)) {
        expect(ormImport.test(readFileSync(file, "utf8")), `${file} imports an ORM`).toBe(false);
      }
    }
  });

  it("keeps Better Auth at the edge", () => {
    for (const file of typescriptFiles(source)) {
      if (file.includes("/infrastructure/") || file.includes("/interface/")) {
        continue;
      }

      expect(
        /\bfrom\s+["']better-auth["']/.test(readFileSync(file, "utf8")),
        `${file} imports better-auth outside an adapter`,
      ).toBe(false);
    }
  });

  it("never reaches into another context's internals", () => {
    const deepImport =
      /\bfrom\s+["']\.\.\/[A-Za-z0-9_-]+\/(?:domain|application|infrastructure|interface)\//;

    for (const file of typescriptFiles(modules)) {
      expect(
        deepImport.test(readFileSync(file, "utf8")),
        `${file} imports another context's layer directly`,
      ).toBe(false);
    }
  });

  it("keeps role-named files in the matching layer", () => {
    const misplaced: string[] = [];

    for (const file of typescriptFiles(modules)) {
      if (/Controller\.ts$/.test(file) && !file.includes("/interface/")) {
        misplaced.push(`${file} must be in interface/`);
      }

      if (/UseCase\.ts$/.test(file) && !file.includes("/application/")) {
        misplaced.push(`${file} must be in application/`);
      }

      if (/Adapter\.ts$/.test(file) && !file.includes("/infrastructure/")) {
        misplaced.push(`${file} must be in infrastructure/`);
      }

      if (
        /Provider\.ts$/.test(file) &&
        !file.includes("/application/ports/") &&
        !file.includes("/infrastructure/")
      ) {
        misplaced.push(`${file} must be a port or an infrastructure adapter`);
      }
    }

    expect(misplaced).toEqual([]);
  });

  it("uses typed domain errors instead of generic ones", () => {
    const genericThrow = /\bthrow\s+new\s+Error\s*\(/;
    const misplaced: string[] = [];

    for (const context of readdirSync(modules, { withFileTypes: true })) {
      if (!context.isDirectory()) continue;

      for (const layer of ["domain", "application"]) {
        const layerPath = join(modules, context.name, layer);

        for (const file of typescriptFiles(layerPath)) {
          if (genericThrow.test(readFileSync(file, "utf8"))) {
            misplaced.push(`${file} throws a generic Error`);
          }
        }
      }
    }

    expect(misplaced).toEqual([]);
  });
});
