import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "@/lib/validations/auth";
import { contactSchema } from "@/lib/validations/contact";

describe("auth validations", () => {
  it("accepts a valid login payload", () => {
    const result = loginSchema.safeParse({
      email: "client@example.com",
      password: "Secret123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects weak registration passwords", () => {
    const result = registerSchema.safeParse({
      fullName: "Jordan Lee",
      email: "jordan@example.com",
      password: "weak",
      confirmPassword: "weak",
      acceptTerms: true,
    });
    expect(result.success).toBe(false);
  });
});

describe("contact validation", () => {
  it("requires a meaningful message", () => {
    const result = contactSchema.safeParse({
      fullName: "Alex Cruz",
      email: "alex@example.com",
      businessName: "Cruz Studio",
      serviceInterest: "website-development",
      budgetRange: "3000-5000",
      preferredContact: "email",
      message: "Too short",
    });
    expect(result.success).toBe(false);
  });
});
