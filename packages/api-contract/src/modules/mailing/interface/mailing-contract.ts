/**
 * Published language of the mailing context. No domain value object, port or
 * link/token detail crosses the boundary.
 */
export type MailPurpose = "email-verification" | "password-reset";

export type MailRequest = Readonly<{
  to: string;
  purpose: MailPurpose;
  link: string;
}>;

export type MailDeliveryResult =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly reason: "provider-unconfigured" | "invalid-message";
    };
