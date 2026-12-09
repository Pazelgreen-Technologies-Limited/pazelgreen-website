import { describe, expect, it } from "vitest";
import { shouldRunProductionMigrations } from "../../scripts/netlify-build";

describe("Netlify production migration gate", () => {
  it("runs migrations only for a real production-context Netlify build", () => {
    expect(shouldRunProductionMigrations({ NETLIFY: "true", CONTEXT: "production", CI: "true" })).toBe(true);
  });

  it.each(["deploy-preview", "branch-deploy", "dev", undefined])("skips migrations for the %s context", context => {
    expect(shouldRunProductionMigrations({ NETLIFY: "true", CONTEXT: context, CI: "true" })).toBe(false);
  });

  it("does not run migrations outside Netlify, even if the context says production", () => {
    expect(shouldRunProductionMigrations({ CONTEXT: "production", CI: "true" })).toBe(false);
  });

  it("does not run migrations during a local Netlify CLI build", () => {
    expect(shouldRunProductionMigrations({ NETLIFY: "true", CONTEXT: "production" })).toBe(false);
  });
});
