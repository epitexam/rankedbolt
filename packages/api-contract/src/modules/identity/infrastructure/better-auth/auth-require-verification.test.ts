import { describe, expect, it } from "bun:test";

describe("Better Auth verification gate", () => {
  it("requires a verified email when REQUIRE_EMAIL_VERIFICATION=true", async () => {
    const original = process.env.REQUIRE_EMAIL_VERIFICATION;
    process.env.DATABASE_URL ??= "postgresql://unused:unused@localhost:5432/unused?schema=public";
    process.env.BETTER_AUTH_URL ??= "http://localhost:3000";
    process.env.WEB_ORIGIN ??= "http://localhost:5173";
    process.env.REQUIRE_EMAIL_VERIFICATION = "true";

    try {
      const suffix = "require-verification";
      const { auth } = await import(`./auth?gate=${suffix}`);

      expect(auth.options.emailAndPassword?.requireEmailVerification).toBe(true);
      expect(auth.options.emailVerification?.sendOnSignIn).toBe(true);
    } finally {
      if (original === undefined) {
        delete process.env.REQUIRE_EMAIL_VERIFICATION;
      } else {
        process.env.REQUIRE_EMAIL_VERIFICATION = original;
      }
    }
  });
});
