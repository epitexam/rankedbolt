import { describe, expect, it } from "bun:test";

import { MailMessage } from "../domain/mail-message";

import { UnconfiguredMailSender } from "./unconfigured-mail-sender";

describe("UnconfiguredMailSender", () => {
  it("fails closed with a generic warning that leaks no message data", async () => {
    const original = console.warn;
    const calls: unknown[][] = [];
    console.warn = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      const message = MailMessage.forPurpose(
        "password-reset",
        "secret@example.com",
        "https://example.com/reset?token=SECRET",
      );

      const result = await new UnconfiguredMailSender().send(message);

      expect(result).toEqual({ ok: false, reason: "provider-unconfigured" });
      expect(calls).toEqual([["[mailing] no provider configured; delivery skipped"]]);
      expect(JSON.stringify(calls)).not.toContain("secret@example.com");
      expect(JSON.stringify(calls)).not.toContain("SECRET");
      expect(JSON.stringify(calls)).not.toContain("http");
    } finally {
      console.warn = original;
    }
  });
});
