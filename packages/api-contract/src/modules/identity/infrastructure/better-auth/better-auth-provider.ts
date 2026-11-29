import type { AuthProvider } from "../../application/ports/auth-provider";
import { Principal } from "../../domain/principal";

type SessionView = {
  user: { id: string; email: string };
};

/** Minimal view of a session; the adapter translates it into a domain Principal. */
export type SessionReader = (headers: Headers) => Promise<SessionView | null>;

export class BetterAuthProvider implements AuthProvider {
  constructor(private readonly readSession: SessionReader) {}

  async currentPrincipal(headers: Readonly<Record<string, string>>): Promise<Principal | null> {
    const session = await this.readSession(new Headers(headers as Record<string, string>));

    if (!session?.user) return null;

    return Principal.create(session.user.id, session.user.email);
  }
}
