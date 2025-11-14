import { test, expect } from "@playwright/test";

test.describe("Locale routing", () => {
  test("redirects / to /en and shows mission", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en(\/)?$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Myanmar Multiethnic Sociocultural Association"
    );
    await expect(page.getByText(/Promote unity/)).toBeVisible();
  });
});