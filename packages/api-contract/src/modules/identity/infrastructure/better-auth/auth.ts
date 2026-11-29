import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { sendMail } from "../../../mailing/index";

import { prisma } from "../prisma/client";
import { createMailCallbacks } from "./mail-callbacks";

const webOrigin = process.env.WEB_ORIGIN;

if (!webOrigin) {
  throw new Error("WEB_ORIGIN is not set");
}

const trustedProxies = (process.env.TRUSTED_PROXIES ?? "172.16.0.0/12,10.0.0.0/8,192.168.0.0/16")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

const mailCallbacks = createMailCallbacks(sendMail);

/**
 * Better Auth instance. It stays inside the identity infrastructure layer:
 * no auth library type is exposed to the application or domain layers.
 */
export const auth = betterAuth({
  appName: "RANKED-BOLT",
  basePath: "/api/auth",
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  trustedOrigins: [webOrigin],
  emailVerification: {
    expiresIn: 900,
    sendOnSignUp: true,
    sendVerificationEmail: mailCallbacks.sendVerificationEmail,
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 12,
    maxPasswordLength: 128,
    autoSignIn: false,
    resetPasswordTokenExpiresIn: 900,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: mailCallbacks.sendResetPassword,
  },
  session: {
    expiresIn: 86400,
    updateAge: 3600,
    freshAge: 900,
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    storage: "database",
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 3 },
    },
  },
  verification: {
    storeIdentifier: "hashed",
  },
  advanced: {
    cookiePrefix: "rankedbolt",
    database: {
      validateSchema: true,
    },
    ipAddress: {
      trustedProxies,
    },
  },
  logger: {
    level: "warn",
  },
  onAPIError: {
    onError: (error) => {
      console.error(
        "[better-auth] API error",
        error instanceof Error ? error.message : "unknown error",
      );
    },
  },
});
