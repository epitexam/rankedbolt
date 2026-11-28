/**
 * Immutable value object of the health context.
 * The domain depends on nothing: no framework, no ORM, no HTTP type.
 */
export class HealthStatus {
  private constructor(private readonly state: "ok" | "unavailable") {}

  static ok(): HealthStatus {
    return new HealthStatus("ok");
  }

  static unavailable(): HealthStatus {
    return new HealthStatus("unavailable");
  }

  get value(): "ok" | "unavailable" {
    return this.state;
  }

  isOk(): boolean {
    return this.state === "ok";
  }
}
