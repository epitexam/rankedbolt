import { describe, expect, it } from "bun:test";

import { InvalidMailRecipient } from "./invalid-mail-recipient";
import { MailMessage } from "./mail-message";

describe("MailMessage", () => {
  it("rejects a blank recipient with the typed domain error", () => {
    expect(() => MailMessage.forPurpose("email-verification", "   ", "https://example.com")) //
      .toThrow(InvalidMailRecipient);
  });

  it("redacts the link and token from its log-safe projection", () => {
    const link = "https://example.com/verify?token=SECRET_TOKEN";
    const message = MailMessage.forPurpose("email-verification", "user@example.com", link);

    const redacted = message.redacted();

    expect(redacted).toEqual({
      recipient: "user@example.com",
      subject: "Verify your email address",
      purpose: "email-verification",
    });
    expect(JSON.stringify(redacted)).not.toContain("SECRET_TOKEN");
    expect(JSON.stringify(redacted)).not.toContain("https://");
  });
});
