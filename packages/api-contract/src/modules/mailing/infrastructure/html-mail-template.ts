import type { MailMessage } from "../domain/mail-message";

/** Escape every interpolated value before it reaches an HTML email. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

/**
 * Renders a branded HTML email from the domain message. This stays in the
 * infrastructure layer so it works with any provider, not just Mailpit.
 */
export function renderMailHtml(message: MailMessage): string {
  const isVerification = message.purpose === "email-verification";
  const tag = isVerification ? "[VÉRIFICATION]" : "[RÉINITIALISATION]";
  const title = isVerification
    ? "Vérifiez votre adresse email"
    : "Réinitialisez votre mot de passe";
  const recipient = escapeHtml(message.recipient);
  const link = escapeHtml(message.body);

  return `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:24px;background:#e8ebe1;font-family:Arial,sans-serif;color:#191d17;">
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;margin:0 auto;border:1px dashed #747871;background:#f8fbf0;">
      <tr><td style="padding:24px;">
        <p style="margin:0 0 16px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#365314;">RANKED-BOLT // ${tag}</p>
        <h1 style="margin:0 0 16px;font-size:26px;line-height:32px;color:#1a2619;">${title}</h1>
        <p style="margin:0 0 16px;font-size:14px;line-height:22px;">Compte : ${recipient}</p>
        <p style="margin:0 0 24px;"><a href="${link}" style="display:inline-block;padding:12px 18px;border:1px solid #1a2619;background:#1a2619;color:#f4f6f0;font-family:monospace;font-size:12px;text-decoration:none;">OUVRIR LE LIEN</a></p>
        <p style="margin:0;font-family:monospace;font-size:11px;word-break:break-all;color:#444842;">${link}</p>
      </td></tr>
    </table>
  </body>
</html>`;
}
