import { describe, expect, it } from "bun:test";

// The auth instance builds a Prisma adapter at import time but never connects in this test.
process.env.DATABASE_URL ??= "postgresql://unused:unused@localhost:5432/unused?schema=public";
process.env.BETTER_AUTH_URL ??= "http://localhost:3000";
process.env.WEB_ORIGIN ??= "http://localhost:5173";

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

  it("wires fire-and-forget mail callbacks without requiring verification yet", () => {
    expect(typeof auth.options.emailVerification?.sendVerificationEmail).toBe("function");
    expect(typeof auth.options.emailAndPassword?.sendResetPassword).toBe("function");
    expect(auth.options.emailVerification?.expiresIn).toBe(900);
    expect(auth.options.emailVerification?.sendOnSignUp).toBe(true);
    const options = auth.options as Record<string, unknown>;
    const emailAndPassword = options.emailAndPassword as Record<string, unknown>;

    expect(emailAndPassword.requireEmailVerification).not.toBe(true);
    expect(options.socialProviders).toBeUndefined();
  });

  it("logs API errors at the edge without exposing them to the caller", () => {
    const original = console.error;
    const calls: unknown[][] = [];
    console.error = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      auth.options.onAPIError?.onError?.(new Error("auth failed"));

      expect(calls).toEqual([["[better-auth] API error", "auth failed"]]);
    } finally {
      console.error = original;
    }
  });
});
