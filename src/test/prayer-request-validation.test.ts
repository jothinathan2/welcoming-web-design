import { describe, expect, it } from "vitest";
import { prayerRequestSchema } from "@/lib/prayer-request-validation";

describe("prayer request validation", () => {
  it("accepts an anonymous request without a name", () => {
    const result = prayerRequestSchema.safeParse({
      name: "",
      message: "Please pray for healing.",
      anonymous: true,
      sharePublicly: false,
    });

    expect(result.success).toBe(true);
  });

  it("requires a name when the visitor does not choose anonymity", () => {
    const result = prayerRequestSchema.safeParse({
      name: "  ",
      message: "Please pray for my family.",
      anonymous: false,
      sharePublicly: true,
    });

    expect(result.success).toBe(false);
  });

  it("rejects blank and overlong prayer messages", () => {
    const blank = prayerRequestSchema.safeParse({
      name: "",
      message: "   ",
      anonymous: true,
      sharePublicly: false,
    });
    const tooLong = prayerRequestSchema.safeParse({
      name: "",
      message: "a".repeat(1501),
      anonymous: true,
      sharePublicly: false,
    });

    expect(blank.success).toBe(false);
    expect(tooLong.success).toBe(false);
  });
});