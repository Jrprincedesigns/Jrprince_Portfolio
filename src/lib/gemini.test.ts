import { describe, expect, it } from "vitest";
import { buildSystemInstruction } from "./gemini";

describe("buildSystemInstruction", () => {
  const text = buildSystemInstruction();

  it("includes the résumé's current and past roles with dates", () => {
    expect(text).toContain("Goldman Sachs — AI UX Engineer (Oct 2026 – Present)");
    expect(text).toContain("Fidelity Investments (Fidelity Charitable) — Senior UX Designer (Apr 2025 – Oct 2026)");
    expect(text).toContain("BLCKSHT — Co-Founder and AI Product Engineer (Apr 2026 – Present)");
    expect(text).toContain("Lambda School — UX Design Certification");
  });

  it("includes the About bio and points to the résumé PDF", () => {
    expect(text).toContain("now I am at Goldman");
    expect(text).toContain("/Lennox_Prince_Jr_Resume.pdf");
  });

  it("still covers every case study, BLCKSHT included", () => {
    expect(text).toContain("Link: /work/blcksht");
  });
});
