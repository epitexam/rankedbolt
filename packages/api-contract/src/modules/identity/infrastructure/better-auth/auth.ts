import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { prisma } from "../prisma/client";

const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:5173";

/**
 * Better Auth instance. It stays inside the identity infrastructure layer:
 * no auth library type is exposed to the application or domain layers.
 */
export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  basePath: "/api/auth",
  trustedOrigins: [webOrigin],
});
