import { describe, expect, it } from "bun:test";

import { GetHealthStatus } from "./application/use-cases/get-health-status";
import { health } from "./index";
import { StaticHealthProvider } from "./infrastructure/static-health-provider";

describe("health module", () => {
  it("returns ok through the HTTP controller", async () => {
    const response = await health.handle(new Request("http://localhost/health"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("resolves the status through the use case", () => {
    const useCase = new GetHealthStatus(new StaticHealthProvider());

    expect(useCase.execute().isOk()).toBe(true);
  });
});
