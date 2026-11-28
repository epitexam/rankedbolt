import { treaty } from "@elysia/eden";
import type { App } from "@rankedbolt/api-contract";

/** Typed Eden Treaty client. The Elysia version is aligned through the catalog. */
export const createApiClient = (baseUrl = "http://localhost:3000") => treaty<App>(baseUrl);

export type { App };
