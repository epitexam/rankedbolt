import { Elysia } from "elysia";

/** Module health : seule route présente dans le squelette. */
export const health = new Elysia().get("/health", () => ({
  status: "ok",
}));
