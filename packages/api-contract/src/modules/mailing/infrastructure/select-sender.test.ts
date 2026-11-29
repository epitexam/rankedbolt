import { describe, expect, it } from "bun:test";

import type { MailSender } from "../application/ports/mail-sender";
import type { MailDelivery } from "../application/results/mail-delivery";
import { MailMessage } from "../domain/mail-message";

import { selectSender } from "./select-sender";

const fakeSender = (result: MailDelivery): MailSender => ({ send: async () => result });
const message = MailMessage.forPurpose(
  "email-verification",
  "user@example.com",
  "https://example.com/verify?token=LOCAL",
);

describe("sender selection", () => {
  it("uses the console sink for MAIL_PROVIDER=console", async () => {
    const original = console.info;
    const calls: unknown[][] = [];
    console.info = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      await selectSender({ provider: "console" }).send(message);

      expect(JSON.stringify(calls)).toContain("email-verification");
    } finally {
      console.info = original;
    }
  });

  it("creates the SMTP adapter only with host and from configured", () => {
    const seen: unknown[] = [];
    const factory = (config: { host: string; port: number; from: string }) => {
      seen.push(config);

      return fakeSender({ ok: true });
    };

    selectSender({ provider: "smtp" }, factory);
    expect(seen).toEqual([]);

    selectSender(
      { provider: "smtp", smtpHost: "127.0.0.1", smtpPort: "1025", mailFrom: "from@example.com" },
      factory,
    );
    expect(seen).toEqual([{ host: "127.0.0.1", port: 1025, from: "from@example.com" }]);
  });

  it("honors a valid custom SMTP port", () => {
    const seen: number[] = [];
    const factory = (config: { host: string; port: number; from: string }) => {
      seen.push(config.port);

      return fakeSender({ ok: true });
    };

    selectSender(
      { provider: "smtp", smtpHost: "mailpit", smtpPort: "2525", mailFrom: "from@example.com" },
      factory,
    );

    expect(seen).toEqual([2525]);
  });

  it("defaults to SMTP port 1025 and rejects invalid ports", () => {
    const seen: number[] = [];
    const factory = (config: { host: string; port: number; from: string }) => {
      seen.push(config.port);

      return fakeSender({ ok: true });
    };

    selectSender({ provider: "smtp", smtpHost: "mailpit", mailFrom: "from@example.com" }, factory);
    selectSender(
      { provider: "smtp", smtpHost: "mailpit", smtpPort: "invalid", mailFrom: "from@example.com" },
      factory,
    );

    expect(seen).toEqual([1025, 1025]);
  });

  it("fails closed for unknown providers", async () => {
    const original = console.warn;
    const calls: unknown[][] = [];
    console.warn = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      const result = await selectSender({ provider: "bunmail" }).send(message);

      expect(result).toEqual({ ok: false, reason: "provider-unconfigured" });
      expect(calls).toEqual([["[mailing] no provider configured; delivery skipped"]]);
    } finally {
      console.warn = original;
    }
  });
});
