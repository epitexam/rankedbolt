import { createTransport } from "nodemailer";

import type { MailSender } from "../application/ports/mail-sender";
import type { MailDelivery } from "../application/results/mail-delivery";
import type { MailMessage } from "../domain/mail-message";

import { renderMailHtml } from "./html-mail-template";

export type SmtpConfig = Readonly<{
  host: string;
  port: number;
  from: string;
  secure?: boolean;
}>;

export type SmtpOutgoingMail = Readonly<{
  from: string;
  to: string;
  subject: string;
  text: string;
  html: string;
}>;

/** Minimal transport shape so tests never open a socket. */
export type SmtpTransport = {
  sendMail(options: SmtpOutgoingMail): Promise<unknown>;
};

/** Self-hosted SMTP adapter, used with a local Mailpit sink in development. */
export class SmtpMailSender implements MailSender {
  constructor(
    private readonly transport: SmtpTransport,
    private readonly from: string,
  ) {}

  async send(message: MailMessage): Promise<MailDelivery> {
    await this.transport.sendMail({
      from: this.from,
      to: message.recipient,
      subject: message.subject,
      text: message.body,
      html: renderMailHtml(message),
    });

    return { ok: true };
  }
}

/** Creates the real transport at the infrastructure edge only. */
export function createSmtpTransport(config: SmtpConfig): SmtpTransport {
  const transporter = createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure ?? false,
  });

  return { sendMail: (options) => transporter.sendMail(options) };
}
