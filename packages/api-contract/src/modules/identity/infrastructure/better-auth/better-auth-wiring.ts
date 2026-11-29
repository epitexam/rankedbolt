import { auth } from "./auth";
import { BetterAuthProvider } from "./better-auth-provider";

/** Wires the Better Auth session reader into the anti-corruption adapter. */
export const createBetterAuthProvider = () =>
  new BetterAuthProvider((headers) => auth.api.getSession({ headers }));
