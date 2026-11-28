import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "bun prisma/seed.ts",
  },
  datasource: {
    // Bun charge automatiquement le .env du workspace. On garde "" pour que
    // `prisma generate` fonctionne même sans DATABASE_URL.
    url: process.env.DATABASE_URL ?? "",
  },
});
