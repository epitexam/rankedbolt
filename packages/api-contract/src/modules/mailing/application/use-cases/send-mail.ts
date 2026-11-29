import { InvalidMailRecipient } from "../../domain/invalid-mail-recipient";
import { MailMessage } from "../../domain/mail-message";

import type { MailSender } from "../ports/mail-sender";
import type { MailDelivery } from "../results/mail-delivery";

/** Command of the send action; no framework, ORM or domain type leaks in. */
export type SendMailCommand = Readonly<{
  recipient: string;
  purpose: "email-verification" | "password-reset";
  link: string;
}>;

/** One business action: compose the message and ask the port to deliver it. */
export class SendMail {
  constructor(private readonly sender: MailSender) {}

  async execute(command: SendMailCommand): Promise<MailDelivery> {
    let message: MailMessage;

    try {
      message = MailMessage.forPurpose(command.purpose, command.recipient, command.link);
    } catch (error: unknown) {
      if (error instanceof InvalidMailRecipient) {
        return { ok: false, reason: "invalid-message" };
      }

      throw error;
    }

    return this.sender.send(message);
  }
}
