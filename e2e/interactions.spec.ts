import { expect, test } from "@playwright/test";
import { clients, proofStripClients } from "../src/content/clients";
import { cutawayHotspots } from "../src/content/cutaway";

test("FAQ search filters and opens matching answers", async ({ page }) => {
  await page.goto("/faq");
  await page.getByLabel("Search the FAQs").fill("solar");
  await expect(page.getByRole("status").filter({ hasText: /matching/ })).toHaveText("1 matching answer");
  await expect(page.getByText(/Mounts and pipes need to be detailed/)).toBeVisible();
});

test("the office map loads only when asked for", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator('iframe[title^="Map showing"]')).toHaveCount(0);
  await page.route(/google\.com\/maps/, (route) => route.abort()); // don't load Google Maps itself
  await page.getByRole("button", { name: "Load interactive map" }).click();
  await expect(page.locator('iframe[title^="Map showing"]')).toHaveAttribute("src", /google\.com\/maps.*Santacruz/);
});

test("Our work shows every client, a few rows at a time on phones", async ({ page, isMobile }) => {
  await page.goto("/projects");
  const section = page.locator('section[aria-labelledby="clients-title"]');
  await expect(section.getByRole("heading", { name: "Organisations we've worked for" })).toBeVisible();
  // A CSS locator, not getByRole: on phones the collapsed tiles are hidden, and roles skip hidden elements.
  const tiles = section.locator("ul > li");
  await expect(tiles).toHaveCount(clients.length);
  for (const client of clients) {
    const mark = client.logo
      ? section.getByRole("img", { name: client.name, exact: true, includeHidden: true })
      : section.getByText(client.name, { exact: true });
    await expect(mark, client.name).toHaveCount(1);
  }

  const showAll = section.getByRole("button", { name: `Show all ${clients.length} clients` });
  if (isMobile) {
    await expect(tiles.filter({ visible: true })).toHaveCount(10);
    await expect(showAll).toHaveAttribute("aria-expanded", "false");
    await showAll.click();
    await expect(section.getByRole("button", { name: "Show fewer clients" })).toHaveAttribute("aria-expanded", "true");
  } else {
    await expect(showAll).toBeHidden();
  }
  await expect(tiles.filter({ visible: true })).toHaveCount(clients.length);
});

test("the home page's proof strip shows the selected logos and links to the full wall", async ({ page }) => {
  await page.goto("/");
  const section = page.locator('section[aria-labelledby="proof-title"]');
  await expect(section.getByRole("heading", { name: "Organisations we've worked for" })).toBeVisible();
  for (const slug of proofStripClients) {
    const client = clients.find((candidate) => candidate.slug === slug)!;
    await expect(section.getByRole("img", { name: client.name, exact: true }), client.name).toHaveCount(1);
  }
  await expect(section.getByRole("link", { name: `See all ${clients.length} clients` })).toHaveAttribute(
    "href",
    "/projects#clients-title",
  );
});

test("the cutaway's markers open their answer, and every answer is in the HTML", async ({ page, request }) => {
  const html = await (await request.get("/")).text();
  for (const hotspot of cutawayHotspots) {
    expect(html, hotspot.label).toContain(hotspot.symptom.replace(/'/g, "&#x27;"));
  }

  await page.goto("/");
  const section = page.locator("#where-water-gets-in");
  await expect(section.getByRole("img", { name: /cutaway of a typical Mumbai housing society block/ })).toBeVisible();
  const markers = section.locator("a[data-hotspot]");
  await expect(markers).toHaveCount(cutawayHotspots.length);
  await expect(section.locator("details[open]")).toHaveCount(0);

  const last = cutawayHotspots.at(-1)!;
  await section.getByRole("link", { name: `${cutawayHotspots.length}: ${last.label}` }).click();
  const item = section.locator(`#hotspot-${last.id}`);
  await expect(item).toHaveAttribute("open", "");
  await expect(item.getByText(last.fix)).toBeVisible();
  await expect(section.locator("details[open]")).toHaveCount(1);
  await expect(section.locator(`a[data-hotspot="${last.id}"]`)).toHaveAttribute("data-active", "true");
});

test("service groups are tabs once loaded, with every panel in the HTML", async ({ page, request, isMobile }) => {
  const html = await (await request.get("/")).text();
  for (const name of ["Terrace &amp; Roof Waterproofing", "Crack Repair &amp; Sealing", "New Construction Waterproofing"]) {
    expect(html).toContain(name);
  }

  await page.goto("/");
  const section = page.locator('section[aria-labelledby="services-title"]');
  const tabs = section.getByRole("tab");
  await expect(tabs).toHaveCount(3);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await expect(section.getByRole("tabpanel")).toHaveCount(1);
  await expect(section.getByRole("link", { name: /Terrace & Roof Waterproofing/ })).toBeVisible();

  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(section.getByRole("link", { name: /Crack Repair & Sealing/ })).toBeVisible();
  await expect(section.getByRole("link", { name: /Terrace & Roof Waterproofing/ })).toBeHidden();

  if (!isMobile) {
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(2)).toBeFocused();
  }
});
