import { expect, test } from "@playwright/test";

test.describe("Antriksh hire site — identity skills", () => {
  test("IAM is a three-column skill, not a badge in the hero", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#top")).not.toContainText("Identity & access");
    await expect(page.locator("#top")).not.toContainText("Policies");
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await expect(page.locator("#skills")).toContainText("Identity & access");
    await expect(page.locator("#skills")).toContainText("Identities");
    await expect(page.locator("#skills")).toContainText("Policies");
    await expect(page.locator("#skills")).toContainText("Access");
    await expect(page.locator("#skills")).toContainText("STS AssumeRole");
  });

  test("the dropped QA track is gone from the whole page", async ({ page }) => {
    await page.goto("/");
    for (const term of ["Playwright", "Selenium", "TestNG", "RestAssured", "Page Object"]) {
      await expect(page.locator("body")).not.toContainText(term);
    }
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
