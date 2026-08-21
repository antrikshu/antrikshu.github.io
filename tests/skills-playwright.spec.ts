import { expect, test } from "@playwright/test";

test.describe("Antriksh hire site — quality skills", () => {
  test("Playwright is a three-column skill, not a test badge in the hero", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#top")).not.toContainText("Quality & Playwright");
    await expect(page.locator("#top")).not.toContainText("Browsers");
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await expect(page.locator("#skills")).toContainText("Quality & Playwright");
    await expect(page.locator("#skills")).toContainText("Browsers");
    await expect(page.locator("#skills")).toContainText("Practices");
    await expect(page.locator("#skills")).toContainText("Related");
    await expect(page.locator("#skills")).toContainText("Selenium");
  });

  test("hero stays type-led until a Ludo hammer export is dropped in", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#top").getByRole("heading", { name: /Antriksh/i })).toBeVisible();
    await expect(page.locator("[data-hero-hammer]")).toHaveCount(0);
  });

  test("hire CTA is on the page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Hire me/i }).first()).toBeVisible();
  });

  test("portrait photo is not on the page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('img[src*="bg-portrait"]')).toHaveCount(0);
  });
});
