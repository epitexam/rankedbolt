import type { MailMessage } from "../../domain/mail-message";

import type { MailDelivery } from "../results/mail-delivery";

/** Port owned by the application layer; infrastructure implements it. */
export interface MailSender {
  send(message: MailMessage): Promise<MailDelivery>;
}
