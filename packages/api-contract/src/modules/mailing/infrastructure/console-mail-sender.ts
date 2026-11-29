import type { MailSender } from "../application/ports/mail-sender";
import type { MailDelivery } from "../application/results/mail-delivery";
import type { MailMessage } from "../domain/mail-message";

/** Development adapter: logs the composed message instead of delivering it. */
export class ConsoleMailSender implements MailSender {
  async send(message: MailMessage): Promise<MailDelivery> {
    console.info("[mailing] console delivery", {
      purpose: message.purpose,
      recipient: message.recipient,
      link: message.body,
    });

    return { ok: true };
  }
}
