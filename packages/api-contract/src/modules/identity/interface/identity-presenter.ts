import type { AuthProvider } from "../application/ports/auth-provider";

import type { AuthenticatedPrincipal } from "./identity-contract";

/**
 * Maps the internal domain `Principal` to the published DTO. This is the only
 * place where the identity domain type reaches the context boundary.
 */
export function createIdentityReader(provider: AuthProvider) {
  return {
    async currentPrincipal(
      headers: Readonly<Record<string, string>>,
    ): Promise<AuthenticatedPrincipal | null> {
      const principal = await provider.currentPrincipal(headers);

      return principal ? { id: principal.id, email: principal.email } : null;
    },
  };
}

export type IdentityReader = ReturnType<typeof createIdentityReader>;
