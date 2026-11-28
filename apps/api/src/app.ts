// Vercel detects Elysia apps through `src/app.ts`. The application itself is
// assembled in @rankedbolt/api-contract; this file only exposes that entry point.
export { type App, app, app as default } from "@rankedbolt/api-contract";
