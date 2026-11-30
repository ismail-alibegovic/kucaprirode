import { expect, test } from "@playwright/test";
import { lines } from "../src/data/products";

const staticRoutes = ["/", "/proizvodi", "/gdje-kupiti", "/kontakt"];
const lineRoutes = lines.map((l) => `/proizvodi/${l.slug}`);
const productRoutes = lines.flatMap((l) => l.products.map((p) => `/proizvodi/${l.slug}/${p.slug}`));

test.describe("routes", () => {
  for (const route of [...staticRoutes, ...lineRoutes]) {
    test(`renders ${route} without errors or horizontal overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1, h2").first()).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  }

  test("every product page responds 200 with a product heading", async ({ request }) => {
    for (const route of productRoutes) {
      const res = await request.get(route);
      expect(res.status(), route).toBe(200);
      expect(await res.text()).toContain("<h1");
    }
  });

  test("unknown route returns 404", async ({ page }) => {
    const res = await page.goto("/ne-postoji");
    expect(res?.status()).toBe(404);
  });
});

test("menu overlay opens, navigates and closes", async ({ page }) => {
  await page.goto("/proizvodi");
  await page.getByRole("button", { name: /meni/i }).click();
  const menu = page.locator("#site-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Kontakt" }).click();
  await expect(page).toHaveURL(/\/kontakt$/);
  await expect(menu).toBeHidden();
});

test("homepage flavour scene pins and swaps flavours on scroll", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop choreography check");
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  const counter = page.locator("#okusi [aria-live]");
  await expect(counter).toContainText("01");
  await page.locator("#okusi").evaluate((el) => {
    const y = el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 2.4;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  });
  await page.waitForTimeout(1500);
  await expect(counter).not.toContainText("01");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("content and navigation remain accessible", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /istraži proizvode/i })).toBeVisible();
    // static fallback of the flavour scene is rendered
    await expect(page.locator("#okusi article").first()).toBeVisible();
  });
});

test("jumping from the footer back into the flavour scene restores the right flavour", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop choreography check");
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  const jump = (y: number) =>
    page.evaluate((y) => {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    }, y);
  await jump(1e6);
  await page.waitForTimeout(1200);
  await jump(3000);
  await page.waitForTimeout(1500);
  // First flavour's description must be hidden once later flavours are active
  const firstDescOpacity = await page.locator("#okusi [data-desc]").first().evaluate((el) => getComputedStyle(el).opacity);
  expect(Number(firstDescOpacity)).toBeLessThan(0.1);
});
