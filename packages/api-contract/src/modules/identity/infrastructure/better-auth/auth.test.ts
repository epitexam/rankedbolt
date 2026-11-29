import { describe, expect, it } from "bun:test";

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
