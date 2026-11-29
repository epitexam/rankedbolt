import { describe, expect, it } from "bun:test";

import { createIdentityController } from "./identity.controller";

describe("identity controller", () => {
  it("mounts the injected handler under its own path", async () => {
    const app = createIdentityController(() => new Response("ok"));

    const response = await app.handle(new Request("http://localhost/api/auth/ping"));

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("ok");
  });
});
