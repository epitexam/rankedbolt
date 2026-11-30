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

  it("uses the site theme colours through bgcolor attributes", () => {
    const html = renderMailHtml(
      MailMessage.forPurpose("email-verification", "user@example.com", "https://example.com"),
    );

    expect(html).toContain('bgcolor="#f2f5eb"');
    expect(html).toContain('bgcolor="#1a2619"');
    expect(html).toContain("color:#f4f6f0");
  });

  it("keeps a clickable escaped CTA link", () => {
    const link = "https://example.com/verify?token=SECRET&next=%3Cscript%3E";
    const html = renderMailHtml(
      MailMessage.forPurpose("email-verification", "user@example.com", link),
    );

    expect(html).toContain(`<a href="${escapeHtml(link)}"`);
    expect(html).toContain("OUVRIR LE LIEN");
  });

  it("rejects hyphenated low-support CSS longhands", () => {
    const html = renderMailHtml(
      MailMessage.forPurpose("email-verification", "user@example.com", "https://example.com"),
    );

    const lowSupport =
      /(?:^|[;"'{\s>])(?:margin|padding|background|border|width|max-width|display|word-break|line-height|letter-spacing|text-decoration|font-weight)(?:-[\w-]+)?\s*:/i;

    expect(lowSupport.test(html)).toBe(false);
    expect(lowSupport.test('<a style="margin:0;background-color:#fff">x</a>')).toBe(true);
    expect(html.toLowerCase()).not.toContain("<body");
  });
});
