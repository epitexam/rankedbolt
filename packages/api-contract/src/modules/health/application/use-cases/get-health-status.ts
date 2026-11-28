import type { HealthStatus } from "../../domain/health-status";

import type { HealthProvider } from "../ports/health-provider";

/** One business action, orchestrating domain objects through a port. */
export class GetHealthStatus {
  constructor(private readonly provider: HealthProvider) {}

  execute(): HealthStatus {
    return this.provider.read();
  }
}
