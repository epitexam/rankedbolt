import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "bun prisma/seed.ts",
  },
  datasource: {
    // Bun loads the .env file from the workspace directory. The empty fallback
    // keeps `prisma generate` working before DATABASE_URL is configured.
    url: process.env.DATABASE_URL ?? "",
  },
});
