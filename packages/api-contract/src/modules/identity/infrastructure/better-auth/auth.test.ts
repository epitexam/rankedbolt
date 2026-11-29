import { describe, expect, it } from "bun:test";

// The auth instance builds a Prisma adapter at import time but never connects in this test.
process.env.DATABASE_URL ??= "postgresql://unused:unused@localhost:5432/unused?schema=public";
process.env.BETTER_AUTH_URL ??= "http://localhost:3000";
process.env.WEB_ORIGIN ??= "http://localhost:5173";
// The default-off gate must not depend on the developer's local .env.
delete process.env.REQUIRE_EMAIL_VERIFICATION;

const { auth } = await import("./auth");

describe("Better Auth instance", () => {
  it("uses the rankedbolt cookie prefix and a 15 minute freshness window", () => {
    expect(auth.options.advanced?.cookiePrefix).toBe("rankedbolt");
    expect(auth.options.session?.freshAge).toBe(900);
  });

  it("keeps the security checks enabled", () => {
    const advanced = (auth.options.advanced ?? {}) as Record<string, unknown>;

    expect(advanced.disableCSRFCheck).not.toBe(true);
    expect(advanced.disableOriginCheck).not.toBe(true);
    expect(auth.options.rateLimit?.enabled).toBe(true);
    expect(auth.options.emailAndPassword?.autoSignIn).toBe(false);
    expect(auth.options.verification?.storeIdentifier).toBe("hashed");
  });

  it("wires mail callbacks with verification off by default", () => {
    expect(typeof auth.options.emailVerification?.sendVerificationEmail).toBe("function");
    expect(typeof auth.options.emailAndPassword?.sendResetPassword).toBe("function");
    expect(auth.options.emailVerification?.expiresIn).toBe(900);
    expect(auth.options.emailVerification?.sendOnSignUp).toBe(true);
    expect(auth.options.emailVerification?.sendOnSignIn).toBe(false);
    expect(auth.options.emailVerification?.autoSignInAfterVerification).toBe(true);
    expect(typeof auth.options.emailVerification?.afterEmailVerification).toBe("function");
    expect(auth.options.emailAndPassword?.requireEmailVerification).toBe(false);
    expect((auth.options as Record<string, unknown>).socialProviders).toBeUndefined();
  });

  it("logs verification without exposing user data", async () => {
    const original = console.info;
    const calls: unknown[][] = [];
    console.info = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      await auth.options.emailVerification?.afterEmailVerification?.(
        { id: "user-1", email: "secret@example.com" } as never,
        {} as never,
      );

      expect(calls).toEqual([["[identity] email verified"]]);
      expect(JSON.stringify(calls)).not.toContain("secret@example.com");
    } finally {
      console.info = original;
    }
  });

  it("logs API errors at the edge without exposing them to the caller", () => {
    const original = console.error;
    const calls: unknown[][] = [];
    console.error = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      (auth.options.onAPIError?.onError as ((error: unknown) => void) | undefined)?.(
        new Error("auth failed"),
      );

      expect(calls).toEqual([["[better-auth] API error", "auth failed"]]);
    } finally {
      console.error = original;
    }
  });
});
