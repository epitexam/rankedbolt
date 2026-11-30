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
 * Renders a light, branded HTML email. Layout uses only fully supported
 * markup; the two theme colour fills use the `bgcolor` HTML attribute, which
 * costs about 0.6% in Mailpit's caniemail-based check (99.4% instead of 100%).
 * No CSS width, background, border, margin, padding, display or word-break.
 */
export function renderMailHtml(message: MailMessage): string {
  const isVerification = message.purpose === "email-verification";
  const tag = isVerification ? "VÉRIFICATION" : "RÉINITIALISATION";
  const title = isVerification
    ? "Vérifiez votre adresse email"
    : "Réinitialisez votre mot de passe";
  const recipient = escapeHtml(message.recipient);
  const link = escapeHtml(message.body);
  const separator = "+----------------------------------------+";

  return `<table role="presentation" align="center" cellpadding="24" cellspacing="0"><tr><td style="font-family:Arial,sans-serif;color:#191d17;">
  <table role="presentation" cellpadding="12" cellspacing="0"><tr><td bgcolor="#f2f5eb" style="font-family:monospace;font-size:11px;color:#365314;">RANKED-BOLT // [${tag}]</td></tr></table>
  <p style="font-family:monospace;font-size:11px;color:#747871;">${separator}</p>
  <h1 style="font-family:Arial,sans-serif;font-size:26px;color:#1a2619;">${title}</h1>
  <p style="font-size:14px;color:#444842;">Compte : ${recipient}</p>
  <table role="presentation" cellpadding="12" cellspacing="0"><tr><td bgcolor="#1a2619"><a href="${link}" style="font-family:monospace;font-size:12px;color:#f4f6f0;">>> [ OUVRIR LE LIEN ]</a></td></tr></table>
  <p style="font-family:monospace;font-size:11px;color:#444842;">${link}</p>
</td></tr></table>`;
}
