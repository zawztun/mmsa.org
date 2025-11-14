import { test, expect } from "@playwright/test";

test.describe("Home sections", () => {
  test("shows hero, CTAs, stats, events", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Myanmar Multiethnic Sociocultural Association"
    );
    await expect(page.locator("section[aria-label='call-to-actions'] .border")).toHaveCount(3);
    await expect(page.locator("section[aria-label='stats'] .border")).toHaveCount(4);
    await expect(page.getByRole("heading", { level: 2, name: /Events & Programs/ })).toBeVisible();
  });
});