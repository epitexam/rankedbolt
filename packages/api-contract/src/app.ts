import { cors } from "@elysia/cors";
import { Elysia } from "elysia";

import { health } from "./modules/health/index";
import { identity } from "./modules/identity/index";

const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:5173";

/** Composition root: every module is assembled here. */
export const app = new Elysia()
  .use(
    cors({
      origin: webOrigin,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  )
  .use(health)
  .use(identity);

/** Type shared with the client Eden (packages/api-client). */
export type App = typeof app;

/** Default export used by Vercel, which does not call `listen()`. */
export default app;
