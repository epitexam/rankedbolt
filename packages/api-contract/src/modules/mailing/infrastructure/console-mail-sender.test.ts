import { describe, expect, it } from "bun:test";

import { MailMessage } from "../domain/mail-message";

import { ConsoleMailSender } from "./console-mail-sender";

describe("ConsoleMailSender", () => {
  it("logs the link for local testing and reports success", async () => {
    const original = console.info;
    const calls: unknown[][] = [];
    console.info = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      const link = "https://example.com/verify?token=LOCAL";
      const result = await new ConsoleMailSender().send(
        MailMessage.forPurpose("email-verification", "user@example.com", link),
      );

      expect(result).toEqual({ ok: true });
      expect(calls).toHaveLength(1);
      expect(JSON.stringify(calls[0])).toContain(link);
    } finally {
      console.info = original;
    }
  });
});
