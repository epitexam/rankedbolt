import type { HealthProvider } from "../application/ports/health-provider";
import { HealthStatus } from "../domain/health-status";

/** Adapter: the detail of where the status comes from stays here. */
export class StaticHealthProvider implements HealthProvider {
  read(): HealthStatus {
    return HealthStatus.ok();
  }
}
