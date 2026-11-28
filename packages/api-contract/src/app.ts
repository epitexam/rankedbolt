import { cors } from "@elysia/cors";
import { Elysia } from "elysia";

import { health } from "./modules/health/index";

/** Composition root: every module is assembled here. */
export const app = new Elysia().use(cors({ origin: true, credentials: false })).use(health);

/** Type shared with the Eden client in packages/api-client. */
export type App = typeof app;

/** Default export used by Vercel, which does not call `listen()`. */
export default app;
