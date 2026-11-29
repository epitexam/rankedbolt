import { auth } from "./infrastructure/better-auth/auth";
import { createBetterAuthProvider } from "./infrastructure/better-auth/better-auth-wiring";
import { createIdentityController } from "./interface/identity.controller";
import { createIdentityReader } from "./interface/identity-presenter";

export type { AuthenticatedPrincipal } from "./interface/identity-contract";
export type { IdentityReader } from "./interface/identity-presenter";

const authProvider = createBetterAuthProvider();

/** Published contract: a DTO reader, never the domain `Principal` itself. */
export const identityReader = createIdentityReader(authProvider);

/** Public Elysia surface of the identity context: /api/auth/* via Better Auth. */
export const identity = createIdentityController(auth.handler);
