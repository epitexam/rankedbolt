import { Elysia } from "elysia";

import { auth } from "./infrastructure/better-auth/auth";
import { createBetterAuthProvider } from "./infrastructure/better-auth/better-auth-wiring";

export type { AuthProvider } from "./application/ports/auth-provider";
export { Principal } from "./domain/principal";

/** Application port implementation, ready to be injected into other contexts. */
export const authProvider = createBetterAuthProvider();

/** Public Elysia surface of the identity context: /api/auth/* via Better Auth. */
export const identity = new Elysia({ name: "identity" }).mount(auth.handler);
