import { test, expect } from "@playwright/test";

test.describe("News demo", () => {
  test("lists posts and opens a detail", async ({ page }) => {
    await page.goto("/en/news");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("News & Announcements");
    await page.getByRole("link", { name: "Read more" }).first().click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});