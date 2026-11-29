import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// `bun run --filter` does not pass Bun's .env values to the spawned Prisma
// process, so load it here for commands that need a datasource URL.
if (!process.env.DATABASE_URL && existsSync(".env")) {
  process.loadEnvFile(".env");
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
