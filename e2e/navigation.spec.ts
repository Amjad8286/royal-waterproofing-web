import { expect, test } from "@playwright/test";

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "Phone layout only");

  test("opens as a modal, closes with Escape and returns focus", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Open menu" });
    await trigger.click();

    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    // Focus stays inside the dialog while it's open.
    await page.keyboard.press("Tab");
    expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("navigates to a service and closes", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByText("Services", { exact: true }).click();
    await menu.getByRole("link", { name: "Basement Waterproofing" }).click();
    await expect(page).toHaveURL(/\/services\/basement-waterproofing$/);
    await expect(menu).toBeHidden();
  });

  test("shows the quick-contact bar only after the hero CTAs scroll away", async ({ page }) => {
    await page.goto("/services/terrace-roof-waterproofing");
    const nav = page.locator('nav[aria-label="Quick contact"]');
    const bar = nav.locator("..");
    await expect(bar).toHaveAttribute("inert", "");
    await page.evaluate(() => window.scrollTo(0, 1600));
    await expect(bar).not.toHaveAttribute("inert", "");
    await expect(nav.getByRole("link", { name: /free inspection/i })).toHaveAttribute(
      "href",
      "/contact?service=terrace-roof-waterproofing",
    );
  });

  test("the quick-contact bar fits a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/services/terrace-roof-waterproofing");
    await page.evaluate(() => window.scrollTo(0, 1600));
    const nav = page.locator('nav[aria-label="Quick contact"]');
    await expect(nav.locator("..")).not.toHaveAttribute("inert", "");
    for (const link of await nav.getByRole("link").all()) {
      // On screen, with the whole label showing.
      const fits = await link.evaluate((a) => {
        const box = a.getBoundingClientRect();
        return box.left >= 0 && box.right <= document.documentElement.clientWidth && a.scrollWidth <= a.clientWidth;
      });
      expect(fits, (await link.textContent()) ?? "").toBe(true);
    }
  });
});

test.describe("floating controls on phones", () => {
  test.skip(({ isMobile }) => !isMobile, "Phone layout only");

  test("the floating WhatsApp button stays hidden on phones, which use the action bar", async ({ page }) => {
    await page.goto("/services/terrace-roof-waterproofing");
    await page.evaluate(() => window.scrollTo(0, 1600));
    await expect(page.locator('a[data-track-location="floating"]')).toBeHidden();
  });

  test("at most two floating controls, and they don't overlap", async ({ page }) => {
    await page.goto("/services/terrace-roof-waterproofing");
    await page.evaluate(() => window.scrollTo(0, 1600));
    await expect(page.locator('nav[aria-label="Quick contact"]').locator("..")).not.toHaveAttribute("inert", "");
    await page.waitForTimeout(400); // let the bar finish sliding in
    const boxes = await page.evaluate(() =>
      [...document.querySelectorAll("body *")]
        .filter((el) => {
          const style = getComputedStyle(el);
          if (style.position !== "fixed" || style.visibility === "hidden" || style.display === "none") return false;
          if (Number(style.opacity) === 0 || el.closest("[inert]") || el.closest("dialog:not([open])")) return false;
          const box = el.getBoundingClientRect();
          // Visible controls only: skips 1px screen-reader-only helpers.
          return box.width > 8 && box.height > 8 && box.bottom > 0 && box.top < window.innerHeight;
        })
        // Only the outermost fixed element of each control.
        .filter((el, _, all) => !all.some((other) => other !== el && other.contains(el)))
        .map((el) => {
          const box = el.getBoundingClientRect();
          return { name: el.tagName + (el.getAttribute("aria-label") ?? ""), left: box.left, right: box.right, top: box.top, bottom: box.bottom };
        }),
    );
    expect(boxes.length, JSON.stringify(boxes)).toBeLessThanOrEqual(2);
    if (boxes.length === 2) {
      const [a, b] = boxes;
      const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      expect(overlap, JSON.stringify(boxes)).toBe(false);
    }
  });
});

test.describe("one primary action per screen", () => {
  for (const route of ["/", "/services/terrace-roof-waterproofing", "/contact"]) {
    test(`at most one primary button in the first screen of ${route}`, async ({ page }) => {
      await page.goto(route);
      const visible = await page.locator('[data-cta="primary"]').evaluateAll((els) =>
        els.filter((el) => {
          const box = el.getBoundingClientRect();
          return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < window.innerHeight && !el.closest("[inert]");
        }).length,
      );
      expect(visible).toBeLessThanOrEqual(1);
      if (route !== "/contact") expect(visible).toBe(1);
    });
  }
});

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "Desktop layout only");

  test("services mega-menu opens, closes with Escape and returns focus", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Services" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = page.locator("#menu-services");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("link", { name: /Bathroom Waterproofing/ })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("skip link moves focus to the main content", async ({ page }) => {
    await page.goto("/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("the top level reads Services, Our work, How we work, Service areas, About and Contact", async ({ page }) => {
    await page.goto("/about");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Our work" })).toHaveAttribute("href", "/projects");
    await expect(nav.getByRole("link", { name: "How we work" })).toHaveAttribute("href", "/how-we-work");
    for (const name of ["Service areas", "About", "Contact"]) await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
    await expect(nav.getByText("Projects", { exact: true })).toHaveCount(0);
  });

  test("the header's call-to-action is outlined until the hero's own has scrolled away", async ({ page }) => {
    await page.goto("/services/terrace-roof-waterproofing");
    const headerCta = page.locator('header a[data-track-location="header"][href="/contact"]');
    await expect(headerCta).not.toHaveAttribute("data-cta", "primary");
    await page.evaluate(() => window.scrollTo(0, 1600));
    await expect(headerCta).toHaveAttribute("data-cta", "primary");
  });

  test("the services menu offers the symptom finder", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("button", { name: "Services" }).click();
    await expect(page.locator("#menu-services").getByRole("link", { name: /Start with the symptom/ })).toHaveAttribute(
      "href",
      "/#where-water-gets-in",
    );
  });

  test("phone number is visible in the header", async ({ page }) => {
    await page.goto("/faq");
    await expect(page.getByRole("banner").getByRole("link", { name: /\+91 97020 08187/ }).first()).toBeVisible();
  });

  test("the floating WhatsApp button appears after the hero, with an accessible name", async ({ page }) => {
    // axe can't check it on load: it's inert until the hero's own buttons scroll away.
    await page.goto("/services/terrace-roof-waterproofing");
    const button = page.locator('a[data-track-location="floating"]');
    await expect(button).toHaveAttribute("inert", "");
    await page.evaluate(() => window.scrollTo(0, 1600));
    await expect(button).not.toHaveAttribute("inert", "");
    await expect(button).toHaveAccessibleName("WhatsApp Us");
  });
});
