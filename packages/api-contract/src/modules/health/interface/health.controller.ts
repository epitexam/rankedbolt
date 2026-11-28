import { Elysia } from "elysia";

import type { GetHealthStatus } from "../application/use-cases/get-health-status";

/** Interface adapter: translates HTTP into a use case call and back. */
export function createHealthController(useCase: GetHealthStatus) {
  return new Elysia().get("/health", () => {
    const status = useCase.execute();

    return { status: status.value };
  });
}
