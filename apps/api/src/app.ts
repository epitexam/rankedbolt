import { cors } from "@elysia/cors";
import { Elysia } from "elysia";

import { health } from "./modules/health/index";

/** Composition root : tous les modules sont assemblés ici. */
export const app = new Elysia()
  .use(cors({ origin: true, credentials: false }))
  .use(health);

/** Type partagé avec le client Eden (packages/api-client). */
export type App = typeof app;

/** Entrypoint utilisé par Vercel (pas de `.listen()` dans ce cas). */
export default app;
