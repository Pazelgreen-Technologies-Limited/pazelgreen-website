import { describe, expect, it } from "vitest";
import { formerUserLabel, userDisplayLabel } from "../../cms/user-label";

describe("readable user labels", () => {
  it("combines a name and email", () => {
    expect(userDisplayLabel({ name: "  Alex Green  ", email: "alex@example.com" })).toBe("Alex Green (alex@example.com)");
  });

  it("uses email when the name is missing", () => {
    expect(userDisplayLabel({ name: "  ", email: "alex@example.com" })).toBe("alex@example.com");
  });

  it("uses a safe label when both values are missing", () => {
    expect(userDisplayLabel({ name: null, email: " " })).toBe("Unnamed user");
  });

  it("labels deleted users while retaining their internal identifier", () => {
    expect(formerUserLabel(42)).toBe("Former user (ID 42)");
  });
});
