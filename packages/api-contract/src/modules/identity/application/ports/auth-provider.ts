import type { Principal } from "../../domain/principal";

/**
 * Port owned by the application layer. An infrastructure adapter (for example
 * a Better Auth adapter) implements it and maps its own types to `Principal`.
 * The provider never depends on an auth library or on HTTP types.
 */
export interface AuthProvider {
  currentPrincipal(headers: Readonly<Record<string, string>>): Promise<Principal | null>;
}
