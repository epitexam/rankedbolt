import type { SendMail } from "../application/use-cases/send-mail";

import type { MailDeliveryResult, MailRequest } from "./mailing-contract";

/** Translates published DTOs into a use case call and back; no business rules. */
export function createMailingApi(useCase: SendMail) {
  return {
    async sendMail(request: MailRequest): Promise<MailDeliveryResult> {
      const result = await useCase.execute({
        recipient: request.to,
        purpose: request.purpose,
        link: request.link,
      });

      return result.ok ? { ok: true } : { ok: false, reason: result.reason };
    },
  };
}

export type MailingApi = ReturnType<typeof createMailingApi>;
