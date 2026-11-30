import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../../../", import.meta.url);
const base = readFileSync(new URL("docker-compose.yml", root), "utf8");
const dev = readFileSync(new URL("docker-compose.dev.yml", root), "utf8");
const overlay = readFileSync(new URL("docker-compose.caddy.yml", root), "utf8");
const scripts = (
  JSON.parse(readFileSync(new URL("package.json", root), "utf8")) as {
    scripts: Record<string, string>;
  }
).scripts;

describe("Docker Compose auth contract", () => {
  it("keeps Mailpit in the dev Compose file without an overlay", () => {
    expect(dev).toContain("mailpit:");
    expect(dev).toContain('"127.0.0.1:1025:1025"');
    expect(dev).toContain('"127.0.0.1:8025:8025"');
    expect(existsSync(new URL("docker-compose.mail.yml", root))).toBe(false);
    expect(scripts["mail:up"]).toContain("-f docker-compose.dev.yml up -d mailpit");
    expect(scripts["mail:down"]).toContain("-f docker-compose.dev.yml down mailpit");
    expect(scripts["mail:down"]).not.toContain("docker-compose.mail.yml");
  });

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
