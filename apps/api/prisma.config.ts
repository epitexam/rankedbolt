import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "prisma/config";

// Prisma no longer loads .env automatically when prisma.config.ts exists, and
// `bun run --filter` sets the cwd to this package. Resolve the env file from
// this config file instead: an apps/api-local override first, then the
// monorepo root. Real environment variables (CI, Docker, prod) always win.
if (!process.env.DATABASE_URL) {
  const candidates = [
    resolve(import.meta.dirname, ".env"),
    resolve(import.meta.dirname, "../../.env"),
  ];
  const envFile = candidates.find((candidate) => existsSync(candidate));
  if (envFile) process.loadEnvFile(envFile);
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "bun prisma/seed.ts",
  },
  datasource: {
    // The empty fallback keeps `prisma generate` working before DATABASE_URL
    // is configured.
    url: process.env.DATABASE_URL ?? "",
  },
});
