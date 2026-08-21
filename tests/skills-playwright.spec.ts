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

  test("new portraits are on the page and the site watermark is 5%", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('img[src*="bg-portrait"]')).toHaveCount(0);
    await expect(page.locator("[data-site-bg]")).toHaveCSS("opacity", "0.05");
    await expect(page.locator('img[src="/bg-sun.jpg"]').first()).toBeVisible();
    await expect(page.locator("#about img[src=\"/bg-front.jpg\"]")).toBeVisible();
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await expect(page.locator("#skills img[src=\"/bg-city.jpg\"]")).toBeVisible();
  });
});
