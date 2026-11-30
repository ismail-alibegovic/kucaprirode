import { expect, test, type Page } from "@playwright/test";
import { lines } from "../src/data/products";

const UNITS = 5.2;

/** Scroll to timeline unit u (0 – 5.2) of the flavour story. */
async function toUnit(page: Page, u: number) {
  await page.evaluate(
    ([u, units]) => {
      const s = document.querySelector("#okusi") as HTMLElement;
      const y = s.getBoundingClientRect().top + window.scrollY + ((s.offsetHeight - innerHeight) * u) / units;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    },
    [u, UNITS] as const,
  );
  await page.waitForTimeout(1500); // scrub smoothing settles
}
const groupAlpha = (page: Page, i: number) => page.locator("#okusi [data-group]").nth(i).evaluate((el) => Number(getComputedStyle(el).opacity));
const finalAlpha = (page: Page) => page.locator("#okusi [data-final]").evaluate((el) => Number(getComputedStyle(el).opacity));
const fill = (page: Page, i: number) => page.locator("#okusi [data-bottle]").nth(i).evaluate((el) => getComputedStyle(el).getPropertyValue("--fill").trim());
const visibleBottles = (page: Page) =>
  page.locator("#okusi [data-bottle]").evaluateAll((els) => els.filter((e) => {
      const refill = e.classList.contains("kp-refill"); // the first layer is a plain bottle
      const f = parseFloat(getComputedStyle(e).getPropertyValue("--fill"));
      return Number(getComputedStyle(e).opacity) > 0.05 && (!refill || f > 0);
    }).length,
  );

test.describe("homepage", () => {
  test("renders without console errors or horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test("hero headline, description and button are visible immediately", async ({ page }) => {
    await page.goto("/", { waitUntil: "commit" });
    await page.locator("#hero-title").waitFor({ state: "attached" });
    for (const sel of ["#hero-title", "section[aria-labelledby=hero-title] p", "section[aria-labelledby=hero-title] a"]) {
      const o = await page.locator(sel).first().evaluate((el) => Number(getComputedStyle(el).opacity));
      expect(o, sel).toBe(1);
    }
    // all three hero bottles are fully inside the hero, none clipped by the viewport
    await page.waitForTimeout(1500);
    const box = await page.evaluate(() => {
      const w = innerWidth;
      return [...document.querySelectorAll("section[aria-labelledby=hero-title] img")].map((i) => {
        const r = i.getBoundingClientRect();
        return r.left >= 0 && r.right <= w;
      });
    });
    expect(box).toEqual([true, true, true]);
  });

  test("story: one bottle per scene, copy never hidden behind it, forward and reverse", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    // arrival at the very start of the story shows the first scene complete
    await toUnit(page, 0);
    expect(await groupAlpha(page, 0)).toBeGreaterThan(0.95);
    expect(await visibleBottles(page)).toBe(1);

    await toUnit(page, 1.75); // scene 2 settled
    expect(await groupAlpha(page, 1)).toBeGreaterThan(0.95);
    expect(await groupAlpha(page, 0)).toBeLessThan(0.05);
    expect(await fill(page, 1)).toBe("100%");
    expect(await visibleBottles(page)).toBe(1);

    await toUnit(page, 3.25); // scene 3 settled
    expect(await groupAlpha(page, 2)).toBeGreaterThan(0.95);
    expect(await groupAlpha(page, 1)).toBeLessThan(0.05);
    expect(await visibleBottles(page)).toBe(1);

    // the bottle never overlaps the copy of the active scene
    const overlap = await page.evaluate(() => {
      const g = document.querySelectorAll("#okusi [data-group]")[2].querySelectorAll("h2, p, li");
      const b = document.querySelector("#okusi [data-tilt]")!.getBoundingClientRect();
      return [...g].some((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return false;
        return r.left < b.right - b.width * 0.2 && r.right > b.left + b.width * 0.2 && r.top < b.bottom && r.bottom > b.top;
      });
    });
    expect(overlap).toBe(false);

    await toUnit(page, 5.2); // closing composition: four equal bottles + HoReCa copy
    expect(await finalAlpha(page)).toBeGreaterThan(0.95);
    const tiles = await page.locator("#okusi [data-tile] img").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
    expect(tiles).toHaveLength(4);
    expect(Math.max(...tiles) - Math.min(...tiles)).toBeLessThanOrEqual(2);
    await expect(page.locator("#okusi [data-final]").getByRole("link", { name: /pogledaj liniju/i }).first()).toBeAttached();

    // reverse, then a fast jump to the end of the page and back
    await toUnit(page, 1.75);
    expect(await groupAlpha(page, 1)).toBeGreaterThan(0.95);
    expect(await finalAlpha(page)).toBeLessThan(0.05);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(500);
    await toUnit(page, 0.1);
    expect(await groupAlpha(page, 0)).toBeGreaterThan(0.95);
    expect(await groupAlpha(page, 1)).toBeLessThan(0.05);
    expect(await visibleBottles(page)).toBe(1);
  });

  test("no scroll position shows an empty stage", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    for (const u of [0, 0.5, 0.9, 1.2, 1.6, 2.1, 2.5, 2.9, 3.5, 3.9, 4.4, 5.2]) {
      await toUnit(page, u);
      const shown = await page.evaluate(() => {
        const vis = (el: Element) => Number(getComputedStyle(el).opacity) > 0.1 && getComputedStyle(el).visibility !== "hidden";
        const bottle = [...document.querySelectorAll("#okusi [data-bottle]")].some(vis);
        const tiles = [...document.querySelectorAll("#okusi [data-tile]")].some(vis);
        return bottle || tiles;
      });
      expect(shown, `unit ${u}`).toBe(true);
    }
  });

  test("navigation to #okusi starts at the beginning of the story and survives route changes", async ({ page }) => {
    await page.goto("/proizvodi", { waitUntil: "networkidle" });
    const narrow = (page.viewportSize()?.width ?? 1440) < 768;
    if (narrow) await page.locator('button[aria-controls="kp-menu"]').click();
    const nav = narrow ? page.locator("#kp-menu") : page.getByRole("navigation", { name: "Glavna navigacija" });
    await nav.getByRole("link", { name: "Okusi" }).click();
    await expect(page).toHaveURL(/#okusi$/);
    await page.waitForTimeout(1800);
    const top = await page.locator("#okusi").evaluate((el) => Math.abs(el.getBoundingClientRect().top));
    expect(top).toBeLessThan(40);
    expect(await groupAlpha(page, 0)).toBeGreaterThan(0.95);
    // leave and come back to the top: scroll triggers of the story are cleaned up
    if (narrow) await page.locator('button[aria-controls="kp-menu"]').click();
    await nav.getByRole("link", { name: "Proizvodi" }).click();
    await expect(page).toHaveURL(/\/proizvodi$/);
    await page.waitForTimeout(800);
    const triggers = await page.evaluate(() => (window as unknown as { __ScrollTrigger: { getAll: () => { trigger?: Element }[] } }).__ScrollTrigger.getAll().filter((t) => t.trigger && !document.contains(t.trigger)).length);
    expect(triggers).toBe(0);
    await page.goto("/", { waitUntil: "networkidle" });
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5);
  });

  test.describe("reduced motion", () => {
    test.use({ reducedMotion: "reduce" });
    test("all content is readable as a static layout", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" });
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      for (const name of ["Aronija", "Jagoda", "Ananas"]) await expect(page.getByRole("heading", { name, exact: true }).last()).toBeVisible();
      await expect(page.getByRole("heading", { name: /HoReCa/ }).last()).toBeVisible();
      await expect(page.locator("#okusi").getByRole("link", { name: /pogledaj liniju/i }).last()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
  });
});

test.describe("navigation", () => {
  test("mobile menu opens and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.locator('button[aria-controls="kp-menu"]').click();
    await expect(page.locator("#kp-menu")).toHaveAttribute("aria-hidden", "false");
    await page.keyboard.press("Escape");
    await expect(page.locator("#kp-menu")).toHaveAttribute("aria-hidden", "true");
  });
});

test.describe("catalogue", () => {
  test("all line and product pages respond, unknown route is 404", async ({ request }) => {
    for (const l of lines) {
      expect((await request.get(`/proizvodi/${l.slug}`)).status()).toBe(200);
      for (const p of l.products) expect((await request.get(`/proizvodi/${l.slug}/${p.slug}`)).status()).toBe(200);
    }
    expect((await request.get("/ne-postoji")).status()).toBe(404);
  });

  for (const route of ["/proizvodi", "/proizvodi/horeca", "/proizvodi/horeca/ananas", "/gdje-kupiti", "/kontakt"]) {
    test(`${route} has no overflow or console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(route, { waitUntil: "networkidle" });
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("contact form", () => {
  const fill = async (page: Page) => {
    await page.goto("/kontakt?upit=ugostiteljstvo", { waitUntil: "networkidle" });
    await expect(page.getByLabel("Vrsta upita")).toHaveValue("ugostiteljstvo");
    await page.getByLabel("Ime i prezime").fill("Test Korisnik");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByLabel("Poruka").fill("Zanima nas ponuda.");
  };

  test("shows success only after the server confirmed delivery", async ({ page }) => {
    await page.route("**/api/kontakt", async (route) => {
      await new Promise((r) => setTimeout(r, 300));
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
    });
    await fill(page);
    await page.getByRole("button", { name: "Pošalji poruku" }).click();
    await expect(page.getByText("Poruka je poslana.")).toHaveCount(0); // not before the response
    await expect(page.getByText("Poruka je poslana.")).toBeVisible();
  });

  test("shows a clear error and no success when delivery fails", async ({ page }) => {
    await page.route("**/api/kontakt", (route) => route.fulfill({ status: 502, contentType: "application/json", body: JSON.stringify({ error: "delivery_failed" }) }));
    await fill(page);
    await page.getByRole("button", { name: "Pošalji poruku" }).click();
    await expect(page.locator("form [role=alert]")).toContainText("Poruka nije poslana.");
    await expect(page.getByText("Poruka je poslana.")).toHaveCount(0);
  });

  test("API rejects invalid input and never fakes success when mail is not configured", async ({ request }) => {
    expect((await request.post("/api/kontakt", { data: { ime: "", email: "x", poruka: "" } })).status()).toBe(400);
    const res = await request.post("/api/kontakt", { data: { ime: "A", email: "a@b.co", poruka: "Hej", tema: "ostalo" } });
    expect([200, 502, 503]).toContain(res.status());
    if (!process.env.RESEND_API_KEY) expect(res.status()).toBe(503);
  });
});
