import { describe, expect, it } from "bun:test";

import { MailMessage } from "../domain/mail-message";

import { escapeHtml, renderMailHtml } from "./html-mail-template";

describe("HTML mail template", () => {
  it("renders a purpose-specific title and the escaped link", () => {
    const message = MailMessage.forPurpose(
      "email-verification",
      "user@example.com",
      "https://example.com/verify?token=SECRET&next=%2F",
    );

    const html = renderMailHtml(message);

    expect(html).toContain("Vérifiez votre adresse email");
    expect(html).toContain("[VÉRIFICATION]");
    expect(html).toContain("https://example.com/verify?token=SECRET&amp;next=%2F");
  });

  it("escapes HTML injection attempts in interpolated values", () => {
    const message = MailMessage.forPurpose(
      "password-reset",
      'user"><script>alert(1)</script>@example.com',
      'https://example.com/reset?token="><script>alert(1)</script>',
    );

    const html = renderMailHtml(message);

    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("&quot;");
  });

  it("escapes the five HTML-sensitive characters", () => {
    expect(escapeHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;");
  });
});
