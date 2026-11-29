import { describe, expect, it } from "bun:test";

import type { MailSender } from "../application/ports/mail-sender";
import { SendMail } from "../application/use-cases/send-mail";

import { createMailingApi } from "./mailing-presenter";

describe("mailing API", () => {
  it("maps the published DTO to the use case and returns only DTO keys", async () => {
    let seen: unknown;
    const sender: MailSender = {
      async send(message) {
        seen = {
          recipient: message.recipient,
          purpose: message.purpose,
          body: message.body,
        };

        return { ok: true };
      },
    };

    const result = await createMailingApi(new SendMail(sender)).sendMail({
      to: "user@example.com",
      purpose: "email-verification",
      link: "https://example.com/verify",
    });

    expect(result).toEqual({ ok: true });
    expect(Object.keys(result)).toEqual(["ok"]);
    expect(seen).toEqual({
      recipient: "user@example.com",
      purpose: "email-verification",
      body: "https://example.com/verify",
    });
  });
});
