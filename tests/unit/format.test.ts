import { describe, expect, it } from "vitest";
import { formatCurrency, slugify } from "@/lib/utilities/format";
import { getStatusMeta } from "@/lib/utilities/status";

describe("format helpers", () => {
  it("formats Philippine peso amounts", () => {
    expect(formatCurrency(2999)).toContain("2,999");
  });

  it("slugifies titles", () => {
    expect(slugify("Business Website Plan")).toBe("business-website-plan");
  });

  it("maps subscription statuses", () => {
    expect(getStatusMeta("active").tone).toBe("success");
    expect(getStatusMeta("past_due").label).toBe("Past Due");
  });
});
