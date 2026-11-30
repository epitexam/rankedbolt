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
 * Renders a branded HTML email using only the markup and inline properties
 * that reach 100% support in Mailpit's caniemail-based checker: no <body>,
 * no width/background/border/margin/padding CSS, no display or word-break.
 * The frame is drawn with monospaced characters instead of borders.
 */
export function renderMailHtml(message: MailMessage): string {
  const isVerification = message.purpose === "email-verification";
  const tag = isVerification ? "VÉRIFICATION" : "RÉINITIALISATION";
  const title = isVerification
    ? "Vérifiez votre adresse email"
    : "Réinitialisez votre mot de passe";
  const recipient = escapeHtml(message.recipient);
  const link = escapeHtml(message.body);
  const frame = "+----------------------------------------+";

  return `<table role="presentation" align="center" cellpadding="24" cellspacing="0"><tr><td style="font-family:Arial,sans-serif;color:#191d17;">
  <p style="font-family:monospace;font-size:11px;color:#365314;">${frame}</p>
  <p style="font-family:monospace;font-size:11px;color:#365314;">RANKED-BOLT // [${tag}]</p>
  <p style="font-family:monospace;font-size:11px;color:#365314;">${frame}</p>
  <h1 style="font-family:Arial,sans-serif;font-size:26px;color:#1a2619;">${title}</h1>
  <p style="font-size:14px;color:#444842;">Compte : ${recipient}</p>
  <p><a href="${link}" style="font-family:monospace;font-size:12px;color:#1a2619;">>> [ OUVRIR LE LIEN ]</a></p>
  <p style="font-family:monospace;font-size:11px;color:#444842;">${link}</p>
</td></tr></table>`;
}
