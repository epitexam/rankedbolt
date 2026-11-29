import type { MailDeliveryResult, MailRequest } from "../../../mailing/index";

type MailContext = { readonly user: { readonly email: string }; readonly url: string };
type SendMail = (request: MailRequest) => Promise<MailDeliveryResult>;

/**
 * Anti-corruption layer between Better Auth and the mailing context. It does
 * not forward the separate token argument; the Better Auth link itself is the
 * one-time credential passed as `link`. Delivery is never awaited so Auth
 * responses cannot be delayed by a slow provider (timing side channel).
 */
export function createMailCallbacks(sendMail: SendMail) {
  const dispatch = (purpose: MailRequest["purpose"], context: MailContext): void => {
    void sendMail({ to: context.user.email, purpose, link: context.url }).catch(
      (error: unknown) => {
        console.error(
          "[identity] mail delivery failed",
          error instanceof Error ? error.message : "unknown error",
        );
      },
    );
  };

  return {
    sendVerificationEmail: async ({ user, url }: MailContext): Promise<void> => {
      dispatch("email-verification", { user, url });
    },
    sendResetPassword: async ({ user, url }: MailContext): Promise<void> => {
      dispatch("password-reset", { user, url });
    },
  };
}

export type MailCallbacks = ReturnType<typeof createMailCallbacks>;
