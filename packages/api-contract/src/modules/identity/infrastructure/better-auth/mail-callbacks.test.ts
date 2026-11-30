import { describe, expect, it } from "bun:test";

import type { MailDeliveryResult, MailRequest } from "../../../mailing/index";

import { createMailCallbacks } from "./mail-callbacks";

const webOrigin = "http://localhost:5173";
const context = {
  user: { email: "user@example.com" },
  url: "https://example.com/verify?token=SECRET&callbackURL=%2F",
};
const resetContext = {
  user: { email: "user@example.com" },
  url: "https://example.com/reset-password/TOKEN?callbackURL=http%3A%2F%2Flocalhost%3A5173%2Freset-password",
};

describe("Better Auth mail callbacks", () => {
  it("maps verification context to the published DTO keys", async () => {
    let seen: MailRequest | undefined;
    const callbacks = createMailCallbacks(async (request) => {
      seen = request;

      return { ok: true };
    }, webOrigin);

    await callbacks.sendVerificationEmail(context);

    expect(seen?.to).toBe("user@example.com");
    expect(seen?.purpose).toBe("email-verification");
    expect(Object.keys(seen ?? {})).toEqual(["to", "purpose", "link"]);
    expect(seen?.link).toContain("token=SECRET");
    expect(seen?.link).toContain("callbackURL=http%3A%2F%2Flocalhost%3A5173");
  });

  it("maps password reset context to the password-reset purpose", async () => {
    let seen: MailRequest | undefined;
    const callbacks = createMailCallbacks(async (request) => {
      seen = request;

      return { ok: true };
    }, webOrigin);

    await callbacks.sendResetPassword(resetContext);

    expect(seen?.purpose).toBe("password-reset");
    expect(seen?.link).toBe(resetContext.url);
    expect(seen?.link).toContain("reset-password");
  });

  it("keeps an unparseable link unchanged", async () => {
    let seen: MailRequest | undefined;
    const callbacks = createMailCallbacks(async (request) => {
      seen = request;

      return { ok: true };
    }, webOrigin);

    await callbacks.sendVerificationEmail({
      user: { email: "user@example.com" },
      url: "not-a-url",
    });

    expect(seen?.link).toBe("not-a-url");
  });

  it("resolves its own promise while delivery is still pending", async () => {
    let resolveDelivery: ((value: MailDeliveryResult) => void) | undefined;
    const delivery = new Promise<MailDeliveryResult>((resolve) => {
      resolveDelivery = resolve;
    });
    const timeout = new Promise<"timeout">((resolve) => {
      setTimeout(() => resolve("timeout"), 50);
    });
    const callbacks = createMailCallbacks(() => delivery, webOrigin);

    const settled = await Promise.race([
      callbacks.sendVerificationEmail(context).then(() => "callback" as const),
      delivery.then(() => "delivery" as const),
      timeout,
    ]);

    expect(settled).toBe("callback");

    resolveDelivery?.({ ok: true });
    await delivery;
  });

  it("logs a rejection without exposing the link", async () => {
    const original = console.error;
    const calls: unknown[][] = [];
    console.error = (...args: unknown[]) => {
      calls.push(args);
    };
    const callbacks = createMailCallbacks(async () => {
      throw new Error("delivery failed");
    }, webOrigin);

    try {
      callbacks.sendVerificationEmail(context);
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(JSON.stringify(calls)).toContain("delivery failed");
      expect(JSON.stringify(calls)).not.toContain("SECRET");
      expect(JSON.stringify(calls)).not.toContain("https://");
    } finally {
      console.error = original;
    }
  });
});
