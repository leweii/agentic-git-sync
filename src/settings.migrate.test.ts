import { describe, it, expect } from "vitest";
import { migrateStaleModels, DEFAULT_SETTINGS } from "./settings";

describe("migrateStaleModels", () => {
  it("blanks retired Gemini/Claude defaults so the catalog default is used (issue #4)", () => {
    const ai = {
      ...DEFAULT_SETTINGS.ai,
      geminiModel: "gemini-2.5-flash",
      claudeModel: "claude-sonnet-4-5",
      providers: [{ provider: "google", token: "t", model: "gemini-2.5-flash", baseUrl: "" }],
    };
    const out = migrateStaleModels(ai);
    expect(out.geminiModel).toBe("");
    expect(out.claudeModel).toBe("");
    expect(out.providers[0].model).toBe("");
  });

  it("keeps explicit current choices", () => {
    const out = migrateStaleModels({ ...DEFAULT_SETTINGS.ai, geminiModel: "gemini-3.8-flash" });
    expect(out.geminiModel).toBe("gemini-3.8-flash");
  });
});
