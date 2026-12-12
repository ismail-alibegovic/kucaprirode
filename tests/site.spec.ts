import { expect, test, type Page } from "@playwright/test";
import { lines } from "../src/data/products";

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

  test("hero: flavour slider shows one flavour, changes on arrow and tab, word fits", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const hero = page.locator("section.fh");
    await expect(hero).not.toHaveAttribute("data-intro", /.*/, { timeout: 5_000 });
    const current = () => hero.locator("[data-slide][data-current] [data-word]").textContent();
    expect(await current()).toBe("Aronija");
    // every word stays inside the screen
    const words = await hero.locator("[data-word]").evaluateAll((els) =>
      els.map((el) => {
        const r = document.createRange();
        r.selectNodeContents(el);
        const b = r.getBoundingClientRect();
        return b.left >= -1 && b.right <= innerWidth + 1;
      }),
    );
    expect(words).toEqual([true, true, true, true]);
    await hero.getByRole("button", { name: "Sljedeći okus" }).click();
    await expect.poll(current, { timeout: 3_000 }).toBe("Jagoda");
    await expect(hero.getByRole("button", { name: "Jagoda" })).toHaveAttribute("aria-current", "true");
    await page.waitForTimeout(1_200);
    await hero.getByRole("button", { name: "Višnja" }).click();
    await expect.poll(current, { timeout: 3_000 }).toBe("Višnja");
    await expect(hero.getByRole("link", { name: "Pogledaj okus" })).toHaveAttribute("href", "/proizvodi/horeca/visnja");
  });

  test("navigation to #okusi lands on the HoReCa section and survives route changes", async ({ page }) => {
    await page.goto("/proizvodi", { waitUntil: "networkidle" });
    const narrow = (page.viewportSize()?.width ?? 1440) < 768;
    if (narrow) await page.locator('button[aria-controls="kp-menu"]').click();
    const nav = narrow ? page.locator("#kp-menu") : page.getByRole("navigation", { name: "Glavna navigacija" });
    await nav.getByRole("link", { name: "Okusi" }).click();
    await expect(page).toHaveURL(/#okusi$/);
    await page.waitForTimeout(1800);
    const top = await page.locator("#okusi").evaluate((el) => Math.abs(el.getBoundingClientRect().top));
    expect(top).toBeLessThan(40);
    await expect(page.locator("#okusi").getByRole("heading", { name: "HoReCa Premium" })).toBeVisible();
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
      await expect(page.locator("section.fh .fh-title")).toHaveText("Aronija, borovnica i crna ribizla");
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
