import { afterEach, describe, expect, it } from "vitest";
import { hasUnlocked, passwordFor, safeEqual, unlockToken } from "./caseLock";

afterEach(() => {
  delete process.env.CASE_PASSWORD_BLCKSHT;
});

describe("case lock", () => {
  it("fails closed when no password is configured", async () => {
    expect(passwordFor("blcksht")).toBeUndefined();
    expect(await unlockToken("blcksht")).toBeNull();
    expect(await hasUnlocked("blcksht", "anything")).toBe(false);
  });

  it("accepts only the token signed with the current password", async () => {
    process.env.CASE_PASSWORD_BLCKSHT = "right";
    const token = (await unlockToken("blcksht"))!;
    expect(token).toMatch(/^[0-9a-f]{64}$/);
    expect(await hasUnlocked("blcksht", token)).toBe(true);
    expect(await hasUnlocked("blcksht", undefined)).toBe(false);
    expect(await hasUnlocked("blcksht", token.slice(1))).toBe(false);

    process.env.CASE_PASSWORD_BLCKSHT = "changed";
    expect(await hasUnlocked("blcksht", token)).toBe(false);
  });

  it("compares strings exactly", () => {
    expect(safeEqual("Culture2026!", "Culture2026!")).toBe(true);
    expect(safeEqual("Culture2026!", "culture2026!")).toBe(false);
    expect(safeEqual("Culture2026!", "Culture2026")).toBe(false);
  });
});
