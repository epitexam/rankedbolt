import { Elysia } from "elysia";

/** Health module: the only route in the skeleton. */
export const health = new Elysia().get("/health", () => ({
  status: "ok",
}));
