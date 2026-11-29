import { describe, expect, it } from "bun:test";

import { Principal } from "../../domain/principal";

import { BetterAuthProvider } from "./better-auth-provider";

describe("BetterAuthProvider", () => {
  it("maps a Better Auth session to a domain Principal", async () => {
    const provider = new BetterAuthProvider(async () => ({
      user: {
        id: "user-1",
        email: "player@example.com",
        emailVerified: true,
      },
    }));

    const principal = await provider.currentPrincipal({ cookie: "session=abc" });

    expect(principal).toBeInstanceOf(Principal);
    expect(principal?.id).toBe("user-1");
    expect(principal?.email).toBe("player@example.com");
    expect(principal).not.toHaveProperty("emailVerified");
  });

  it("returns null when there is no session", async () => {
    const provider = new BetterAuthProvider(async () => null);

    expect(await provider.currentPrincipal({})).toBeNull();
  });
});
