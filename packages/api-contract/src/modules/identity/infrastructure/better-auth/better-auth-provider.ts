import type { AuthProvider } from "../../application/ports/auth-provider";
import { Principal } from "../../domain/principal";

import { auth } from "./auth";

/** Anti-corruption layer: maps a Better Auth session to the domain Principal. */
export class BetterAuthProvider implements AuthProvider {
  async currentPrincipal(headers: Readonly<Record<string, string>>): Promise<Principal | null> {
    const session = await auth.api.getSession({
      headers: new Headers(headers as Record<string, string>),
    });

    if (!session?.user) return null;

    return Principal.create(session.user.id, session.user.email);
  }
}
