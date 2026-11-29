import { SendMail } from "./application/use-cases/send-mail";
import { ConsoleMailSender } from "./infrastructure/console-mail-sender";
import { UnconfiguredMailSender } from "./infrastructure/unconfigured-mail-sender";
import { createMailingApi } from "./interface/mailing-presenter";

export type {
  MailDeliveryResult,
  MailPurpose,
  MailRequest,
} from "./interface/mailing-contract";

const sender =
  process.env.MAIL_PROVIDER === "console" ? new ConsoleMailSender() : new UnconfiguredMailSender();

/** Published contract: a DTO-based send function, never a domain or port type. */
export const sendMail = createMailingApi(new SendMail(sender)).sendMail;
