import type { MailSender } from "../application/ports/mail-sender";

import { ConsoleMailSender } from "./console-mail-sender";
import { createSmtpTransport, SmtpMailSender } from "./smtp-mail-sender";
import { UnconfiguredMailSender } from "./unconfigured-mail-sender";

export type SenderConfig = Readonly<{
  provider?: string;
  smtpHost?: string;
  smtpPort?: string;
  mailFrom?: string;
}>;

export type SmtpSenderFactory = (config: {
  host: string;
  port: number;
  from: string;
}) => MailSender;

const defaultSmtpFactory: SmtpSenderFactory = ({ host, port, from }) =>
  new SmtpMailSender(createSmtpTransport({ host, port, from }), from);

/** Selects an adapter without throwing when configuration is incomplete. */
export function selectSender(
  config: SenderConfig,
  createSmtp: SmtpSenderFactory = defaultSmtpFactory,
): MailSender {
  if (config.provider === "console") {
    return new ConsoleMailSender();
  }

  if (config.provider === "smtp") {
    const host = config.smtpHost;
    const from = config.mailFrom;

    if (!host || !from) {
      return new UnconfiguredMailSender();
    }

    const parsed = Number(config.smtpPort ?? "1025");
    const port = Number.isInteger(parsed) && parsed > 0 ? parsed : 1025;

    return createSmtp({ host, port, from });
  }

  return new UnconfiguredMailSender();
}
