import { test, expect } from "@playwright/test";

test.describe("public site smoke", () => {
  test("home page loads with brand and primary CTA", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /apex technology/i }).first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /view subscription plans/i }).first()
    ).toBeVisible();
  });

  test("pricing page renders plans", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText(/business website/i).first()).toBeVisible();
  });

  test("login page is accessible", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
  });
});
