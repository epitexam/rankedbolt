import { describe, expect, it } from "bun:test";

import type { AuthProvider } from "../application/ports/auth-provider";
import { Principal } from "../domain/principal";

import { createIdentityReader } from "./identity-presenter";

const headers = { cookie: "session_token=test" };

describe("identity presenter", () => {
  it("maps the domain principal to the published DTO", async () => {
    const provider: AuthProvider = {
      currentPrincipal: async () => Principal.create("user-1", "user@example.com"),
    };

    expect(await createIdentityReader(provider).currentPrincipal(headers)).toEqual({
      id: "user-1",
      email: "user@example.com",
    });
  });

  it("publishes null when there is no authenticated principal", async () => {
    const provider: AuthProvider = { currentPrincipal: async () => null };

    expect(await createIdentityReader(provider).currentPrincipal(headers)).toBeNull();
  });
});
