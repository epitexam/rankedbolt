import { describe, expect, it } from "bun:test";

import { MailMessage } from "../domain/mail-message";

import { SmtpMailSender, type SmtpOutgoingMail } from "./smtp-mail-sender";

const message = MailMessage.forPurpose(
  "password-reset",
  "user@example.com",
  "https://example.com/reset?token=SECRET",
);

describe("SmtpMailSender", () => {
  it("sends only the domain fields through the injected transport", async () => {
    let seen: SmtpOutgoingMail | undefined;
    const sender = new SmtpMailSender(
      {
        async sendMail(options) {
          seen = options;

          return { messageId: "test" };
        },
      },
      "RANKED-BOLT <no-reply@ranked-bolt.local>",
    );

    expect(await sender.send(message)).toEqual({ ok: true });
    expect(seen).toMatchObject({
      from: "RANKED-BOLT <no-reply@ranked-bolt.local>",
      to: "user@example.com",
      subject: "Reset your password",
      text: "https://example.com/reset?token=SECRET",
    });
    expect(seen?.html).toContain("Réinitialisez votre mot de passe");
    expect(seen?.html).toContain("https://example.com/reset?token=SECRET");
  });

  it("propagates a transport failure to the edge logger", async () => {
    const sender = new SmtpMailSender(
      {
        async sendMail() {
          throw new Error("connection refused");
        },
      },
      "RANKED-BOLT <no-reply@ranked-bolt.local>",
    );

    await expect(sender.send(message)).rejects.toThrow("connection refused");
  });

  it("never logs the link or token", async () => {
    const original = { info: console.info, warn: console.warn, error: console.error };
    const calls: unknown[][] = [];
    const capture = (...args: unknown[]) => {
      calls.push(args);
    };
    console.info = capture;
    console.warn = capture;
    console.error = capture;

    try {
      const sender = new SmtpMailSender(
        {
          async sendMail() {
            return { messageId: "test" };
          },
        },
        "RANKED-BOLT <no-reply@ranked-bolt.local>",
      );

      await sender.send(message);

      expect(calls).toEqual([]);
    } finally {
      console.info = original.info;
      console.warn = original.warn;
      console.error = original.error;
    }
  });
});
