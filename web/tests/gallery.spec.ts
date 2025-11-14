import { test, expect } from "@playwright/test";

test.describe("Gallery demo", () => {
  test("shows image grid", async ({ page }) => {
    await page.goto("/en/gallery");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Media Gallery");
    await expect(page.locator("img")).toHaveCount(6);
  });
});