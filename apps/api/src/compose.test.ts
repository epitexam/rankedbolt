import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";

const root = new URL("../../../", import.meta.url);
const base = readFileSync(new URL("docker-compose.yml", root), "utf8");
const overlay = readFileSync(new URL("docker-compose.caddy.yml", root), "utf8");

describe("Docker Compose auth contract", () => {
  it("defaults the API to development mode", () => {
    expect(base).toContain(`NODE_ENV: \${NODE_ENV:-development}`);
    expect(overlay).toContain("NODE_ENV: production");
  });

  it("requires BETTER_AUTH_URL and forwards optional versioned secrets", () => {
    expect(base).toContain(
      `BETTER_AUTH_URL: \${BETTER_AUTH_URL:?set BETTER_AUTH_URL in your environment}`,
    );
    expect(base).toContain(`BETTER_AUTH_SECRETS: \${BETTER_AUTH_SECRETS:-}`);
    expect(base).not.toContain(`BETTER_AUTH_URL: \${BETTER_AUTH_URL:-`);
  });

  it("runs the Caddy overlay with production HTTPS auth origins", () => {
    expect(overlay).toContain(`BETTER_AUTH_URL: https://\${DOMAIN:-localhost}`);
    expect(overlay).toContain(`WEB_ORIGIN: https://\${DOMAIN:-localhost}`);
  });
});
