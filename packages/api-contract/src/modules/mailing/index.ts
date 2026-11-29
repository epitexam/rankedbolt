import { SendMail } from "./application/use-cases/send-mail";
import { selectSender } from "./infrastructure/select-sender";
import { createMailingApi } from "./interface/mailing-presenter";

export type {
  MailDeliveryResult,
  MailPurpose,
  MailRequest,
} from "./interface/mailing-contract";

const sender = selectSender({
  provider: process.env.MAIL_PROVIDER,
  smtpHost: process.env.SMTP_HOST,
  smtpPort: process.env.SMTP_PORT,
  mailFrom: process.env.MAIL_FROM,
});

/** Published contract: a DTO-based send function, never a domain or port type. */
export const sendMail = createMailingApi(new SendMail(sender)).sendMail;
