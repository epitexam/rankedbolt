import { describe, expect, it } from "bun:test";

import type { MailSender } from "../ports/mail-sender";
import type { MailDelivery } from "../results/mail-delivery";

import { SendMail } from "./send-mail";

function stubSender(result: MailDelivery): { sender: MailSender; message: () => unknown } {
  let seen: unknown;

  return {
    sender: {
      async send(message) {
        seen = {
          recipient: message.recipient,
          subject: message.subject,
          purpose: message.purpose,
          body: message.body,
        };

        return result;
      },
    },
    message: () => seen,
  };
}

describe("SendMail", () => {
  it("composes a message with the link and passes delivery through", async () => {
    const { sender, message } = stubSender({ ok: true });

    const result = await new SendMail(sender).execute({
      recipient: "user@example.com",
      purpose: "password-reset",
      link: "https://example.com/reset?token=TOKEN",
    });

    expect(result).toEqual({ ok: true });
    expect(message()).toEqual({
      recipient: "user@example.com",
      subject: "Reset your password",
      purpose: "password-reset",
      body: "https://example.com/reset?token=TOKEN",
    });
  });

  it("returns a typed failure for a blank recipient", async () => {
    const { sender, message } = stubSender({ ok: true });

    const result = await new SendMail(sender).execute({
      recipient: "  ",
      purpose: "email-verification",
      link: "https://example.com/verify",
    });

    expect(result).toEqual({ ok: false, reason: "invalid-message" });
    expect(message()).toBeUndefined();
  });
});
