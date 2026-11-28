import type { HealthStatus } from "../../domain/health-status";

/** Port owned by the application layer; infrastructure implements it. */
export interface HealthProvider {
  read(): HealthStatus;
}
