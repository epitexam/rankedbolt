import { createAuthClient } from "better-auth/svelte";
import { PUBLIC_API_URL } from "$app/env/public";

/** Better Auth client hosted by the API, not by this SvelteKit app. */
export const authClient = createAuthClient({
  baseURL: PUBLIC_API_URL,
});
