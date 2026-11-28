import { describe, expect, it } from "bun:test";

import { health } from "./index";

describe("health module", () => {
  it("returns ok", async () => {
    const response = await health.handle(new Request("http://localhost/health"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });
});
