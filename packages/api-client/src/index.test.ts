import { describe, expect, it } from "bun:test";

import { createApiClient } from "./index";

describe("createApiClient", () => {
  it("exposes the health route", () => {
    const api = createApiClient("http://localhost:3000");

    expect(typeof api.health.get).toBe("function");
  });
});
