/** Expected delivery outcomes returned by the application layer. */
export type MailDelivery =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly reason: "provider-unconfigured" | "invalid-message";
    };
