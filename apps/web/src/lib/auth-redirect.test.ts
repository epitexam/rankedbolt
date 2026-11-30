import { describe, expect, it } from "bun:test";

import { safeNext } from "./auth-redirect";

describe("safeNext", () => {
  it("keeps local absolute paths", () => {
    expect(safeNext("/dashboard?tab=1")).toBe("/dashboard?tab=1");
  });

  it("blocks protocol-relative and absolute external URLs", () => {
    expect(safeNext("//evil.example")).toBe("/");
    expect(safeNext("https://evil.example")).toBe("/");
  });

  it("blocks backslash- and control-character obfuscation", () => {
    expect(safeNext("/\\evil.example")).toBe("/");
    expect(safeNext("/\t/evil.example")).toBe("/");
    expect(safeNext("/%5Cevil.example")).toBe("/");
  });

  it("falls back to the dashboard", () => {
    expect(safeNext(null)).toBe("/");
  });
});
