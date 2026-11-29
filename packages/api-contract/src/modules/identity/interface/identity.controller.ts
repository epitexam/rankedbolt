import { Elysia } from "elysia";

type HttpHandler = (request: Request) => Response | Promise<Response>;

/**
 * Mounts the auth provider's HTTP surface. The handler is injected so the
 * interface layer never imports the external auth library itself.
 */
export function createIdentityController(handler: HttpHandler) {
  return new Elysia({ name: "identity" }).mount(handler);
}
