import { treaty } from "@elysia/eden";
import type { App } from "@rankedbolt/api";

/** Client typé Eden Treaty. La version d'Elysia est alignée via le catalog. */
export const createApiClient = (baseUrl = "http://localhost:3000") =>
  treaty<App>(baseUrl);

export type { App };
