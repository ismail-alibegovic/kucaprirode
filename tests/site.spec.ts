import { expect, test, type Page } from "@playwright/test";
import { lines } from "../src/data/products";

/** Scroll to reference progress p (1 % = 1/6 viewport) of the flavour stage. */
async function toP(page: Page, p: number) {
  await page.evaluate((p) => {
    const stage = document.querySelector("#okusi")!;
    const y = stage.getBoundingClientRect().top + window.scrollY - innerHeight * 0.25 + (p * innerHeight) / 6;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  }, p);
  await page.waitForTimeout(1600); // scrub smoothing settles
}
const groupOpacity = (page: Page, i: number) =>
  page.locator("#okusi [data-group]").nth(i).evaluate((el) => Number(getComputedStyle(el).opacity));
const fill = (page: Page, i = 1) =>
  page.locator("#okusi [data-bottle]").nth(i).evaluate((el) => getComputedStyle(el).getPropertyValue("--fill").trim());

test.describe("homepage prototype", () => {
  test("renders without console errors or horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test("hero entrance is sequential and completes", async ({ page }) => {
    await page.goto("/", { waitUntil: "commit" });
    // Sample every frame for 2.5 s: at some moment line 1 must lead line 4 clearly.
    const maxLead = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let lead = 0;
          const t0 = performance.now();
          const tick = () => {
            const ls = [...document.querySelectorAll("[data-line]")].map((e) => Number(getComputedStyle(e).opacity));
            if (ls.length > 3) lead = Math.max(lead, ls[0] - ls[3]);
            if (performance.now() - t0 < 2500) requestAnimationFrame(tick);
            else resolve(lead);
          };
          tick();
        }),
    );
    expect(maxLead).toBeGreaterThan(0.25);
    await page.waitForTimeout(300);
    const done = await page.locator("[data-line], [data-cta]").evaluateAll((els) => els.map((e) => Number(getComputedStyle(e).opacity)));
    done.forEach((o) => expect(o).toBeGreaterThan(0.99));
  });

  test("scroll states: settle, mid-transition, arrival, reverse and fast jumps", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await toP(page, 3);
    expect(await groupOpacity(page, 0)).toBeGreaterThan(0.95);
    expect(await groupOpacity(page, 1)).toBeLessThan(0.05);

    await toP(page, 12); // upright midpoint: both groups invisible (reference rest of copy)
    expect(await groupOpacity(page, 0)).toBeLessThan(0.1);
    expect(await groupOpacity(page, 1)).toBeLessThan(0.1);

    await toP(page, 20);
    expect(await groupOpacity(page, 1)).toBeGreaterThan(0.95);
    expect(await fill(page)).toBe("100%");

    await toP(page, 37); // flavour 3 settled, second refill complete
    expect(await groupOpacity(page, 2)).toBeGreaterThan(0.95);
    expect(await groupOpacity(page, 1)).toBeLessThan(0.05);
    expect(await fill(page, 2)).toBe("100%");

    await toP(page, 70); // letters settled into the word
    const colY = await page.locator("#okusi [data-col]").evaluateAll((els) => els.map((e) => Math.abs(new DOMMatrix(getComputedStyle(e).transform).m42)));
    colY.forEach((y) => expect(y).toBeLessThan(4));

    // reverse back to flavour 1
    await toP(page, 3);
    expect(await groupOpacity(page, 0)).toBeGreaterThan(0.95);
    expect(await groupOpacity(page, 1)).toBeLessThan(0.05);
    expect(parseFloat(await fill(page))).toBeLessThan(0);

    // fast jump to the end of the page and back into the middle
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(600);
    await toP(page, 20);
    expect(await groupOpacity(page, 0)).toBeLessThan(0.05);
    expect(await groupOpacity(page, 1)).toBeGreaterThan(0.95);
  });

  test.describe("reduced motion", () => {
    test.use({ reducedMotion: "reduce" });
    test("all content visible without animation", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" });
      for (const el of await page.locator("[data-line]").all()) expect(Number(await el.evaluate((e) => getComputedStyle(e).opacity))).toBe(1);
      await expect(page.getByRole("heading", { name: "Aronija" }).last()).toBeVisible();
      await expect(page.getByRole("heading", { name: "Jagoda" }).last()).toBeVisible();
      await expect(page.getByRole("heading", { name: "Ananas" }).last()).toBeVisible();
    });
  });

  test("mobile menu opens and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    const btn = page.locator('button[aria-controls="kp-menu"]');
    await btn.click();
    await expect(page.locator("#kp-menu")).toHaveAttribute("aria-hidden", "false");
    await page.keyboard.press("Escape");
    await expect(page.locator("#kp-menu")).toHaveAttribute("aria-hidden", "true");
  });
});

test.describe("catalogue routes (unchanged, pending Phase 5)", () => {
  test("all line and product pages respond", async ({ request }) => {
    for (const l of lines) {
      expect((await request.get(`/proizvodi/${l.slug}`)).status()).toBe(200);
      for (const p of l.products) expect((await request.get(`/proizvodi/${l.slug}/${p.slug}`)).status()).toBe(200);
    }
    expect((await request.get("/ne-postoji")).status()).toBe(404);
  });
});
