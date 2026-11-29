import type { MailSender } from "../application/ports/mail-sender";
import type { MailDelivery } from "../application/results/mail-delivery";
import type { MailMessage } from "../domain/mail-message";

/**
 * Fail-closed adapter: no provider is configured, so nothing is delivered and
 * no message content or URL is written to the log.
 */
export class UnconfiguredMailSender implements MailSender {
  async send(_message: MailMessage): Promise<MailDelivery> {
    console.warn("[mailing] no provider configured; delivery skipped");

    return { ok: false, reason: "provider-unconfigured" };
  }
}
