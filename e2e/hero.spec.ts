import { expect, test } from "@playwright/test";

/**
 * The home hero: one photo (the slideshow was retired in the redesign), loaded
 * eagerly with art direction for phones, a caption that labels it as stock,
 * and one primary action on screen.
 */
test.describe("home hero", () => {
  test("loads one photo, eagerly, with a portrait crop for phones", async ({ request }) => {
    const html = await (await request.get("/")).text();
    const pictures = html.match(/<picture>[\s\S]*?<\/picture>/g) ?? [];
    expect(pictures).toHaveLength(1);
    expect(pictures[0]).toMatch(/fetchPriority="high"|fetchpriority="high"/);
    expect(pictures[0]).toMatch(/<source media="\(max-width: 1023px\) and \(orientation: portrait\)"/);
    expect(html).not.toContain('aria-roledescription="carousel"');
  });

  test("labels the photo as a stock photo", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('section[aria-labelledby="hero-title"]').getByText(/\(stock photo\)$/)).toBeVisible();
  });

  test("shows the inspection form on desktop and the call-to-action on phones", async ({ page, isMobile }) => {
    await page.goto("/");
    const hero = page.locator('section[aria-labelledby="hero-title"]');
    const form = hero.getByRole("heading", { name: "Get a free inspection" });
    const cta = hero.getByRole("link", { name: "Get Free Inspection" });
    if (isMobile) {
      await expect(form).toBeHidden();
      await expect(cta).toBeVisible();
      await expect(hero.getByRole("link", { name: "Call Now" })).toBeVisible();
      await expect(hero.getByRole("link", { name: /Leaking right now/ })).toBeVisible();
    } else {
      await expect(form).toBeVisible();
      await expect(cta).toBeHidden();
      await expect(hero.getByRole("link", { name: /\+91 97020 08187/ })).toBeVisible();
    }
  });
});
