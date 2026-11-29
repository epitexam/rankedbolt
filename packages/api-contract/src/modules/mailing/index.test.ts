import { describe, expect, it } from "bun:test";

const request = {
  to: "user@example.com",
  purpose: "email-verification" as const,
  link: "https://example.com/verify?token=LOCAL",
};

async function loadWithProvider(provider: string | undefined) {
  const previous = process.env.MAIL_PROVIDER;

  if (provider === undefined) {
    delete process.env.MAIL_PROVIDER;
  } else {
    process.env.MAIL_PROVIDER = provider;
  }

  try {
    return await import(`./index?provider=${encodeURIComponent(String(provider))}`);
  } finally {
    if (previous === undefined) {
      delete process.env.MAIL_PROVIDER;
    } else {
      process.env.MAIL_PROVIDER = previous;
    }
  }
}

describe("mailing public surface", () => {
  it("uses the console adapter when MAIL_PROVIDER=console", async () => {
    const original = console.info;
    const calls: unknown[][] = [];
    console.info = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      const { sendMail } = await loadWithProvider("console");

      expect(await sendMail(request)).toEqual({ ok: true });
      expect(JSON.stringify(calls)).toContain(request.link);
    } finally {
      console.info = original;
    }
  });

  it("fails closed when MAIL_PROVIDER is unset", async () => {
    const original = console.warn;
    const calls: unknown[][] = [];
    console.warn = (...args: unknown[]) => {
      calls.push(args);
    };

    try {
      const { sendMail } = await loadWithProvider(undefined);

      expect(await sendMail(request)).toEqual({ ok: false, reason: "provider-unconfigured" });
      expect(calls).toEqual([["[mailing] no provider configured; delivery skipped"]]);
      expect(JSON.stringify(calls)).not.toContain("http");
    } finally {
      console.warn = original;
    }
  });
});
