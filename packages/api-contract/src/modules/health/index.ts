import { GetHealthStatus } from "./application/use-cases/get-health-status";
import { StaticHealthProvider } from "./infrastructure/static-health-provider";
import { createHealthController } from "./interface/health.controller";

// The only composition point of this bounded context.
const getHealthStatus = new GetHealthStatus(new StaticHealthProvider());

export const health = createHealthController(getHealthStatus);
