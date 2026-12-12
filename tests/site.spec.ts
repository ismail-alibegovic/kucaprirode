import { expect, test, type Page } from "@playwright/test";
import { lines } from "../src/data/products";
import { STORY } from "../src/motion/config";

/** Timeline length — 3 flavours + closing composition (mirrors Story.tsx). */
const UNITS = STORY.hold + 2 * (STORY.hold + STORY.transition) + STORY.transition + STORY.finalHold;
/** Middle of each readable hold: Aronija, Jagoda, Ananas, closing set. */
const HOLD = [0.5, STORY.hold * 2 + STORY.transition - 0.5, STORY.hold * 3 + STORY.transition * 2 - 0.5, UNITS - 0.3];

/** Scroll to timeline unit u (0 – UNITS) of the flavour story. */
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
  await page.waitForTimeout(400); // scrub is direct (no smoothing) — one frame is enough, keep a margin
}
const alpha = (page: Page, sel: string, i = 0) => page.locator(`#okusi ${sel}`).nth(i).evaluate((el) => (getComputedStyle(el).visibility === "hidden" ? 0 : Number(getComputedStyle(el).opacity)));
/** Opacity of every bottle photo of the travelling bottle. */
const photos = (page: Page) =>
  page.locator("#okusi [data-photo]").evaluateAll((els) => els.map((e) => (getComputedStyle(e).visibility === "hidden" ? 0 : Number(getComputedStyle(e).opacity))));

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

  test("story: exactly one complete bottle photo at every position, forward and reverse", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const step = 0.04;
    const check = async (u: number) => {
      await toUnit(page, u);
      const o = await photos(page);
      const shown = o.filter((v) => v > 0);
      // never two labels at once, never a half-faded label
      expect(shown, `unit ${u.toFixed(2)}: ${o.join(",")}`).toEqual([1]);
    };
    const [from, to] = [STORY.hold - 0.1, STORY.hold + STORY.transition + 0.1]; // Aronija → Jagoda
    for (let u = from; u <= to; u += step) await check(u);
    for (let u = to; u >= from; u -= step) await check(u); // and back
    const s2 = 2 * STORY.hold + STORY.transition; // Jagoda → Ananas, then Ananas → set
    for (const k of [0, 0.3, 0.45, 0.5, 0.7, 1]) await check(s2 + k * STORY.transition);
    for (const k of [0.3, 0.6, 1]) await check(s2 + STORY.hold + STORY.transition + k * STORY.transition);
    await check(UNITS);
  });

  test("story: each flavour has a readable hold; copy is never covered by the bottle", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    for (let i = 0; i < 3; i++) {
      for (const d of [-0.35, 0, 0.35]) {
        await toUnit(page, HOLD[i] + d);
        expect(await alpha(page, "[data-copy]", i), `scene ${i} @${d}`).toBe(1);
        expect(await photos(page)).toEqual([0, 1, 2].map((k) => (k === i ? 1 : 0)));
        for (let k = 0; k < 3; k++) if (k !== i) expect(await alpha(page, "[data-copy]", k)).toBe(0);
      }
      const overlap = await page.evaluate((i) => {
        const b = document.querySelector("#okusi [data-mover]")!.getBoundingClientRect();
        const copy = document.querySelectorAll("#okusi [data-copy]")[i].querySelectorAll("p, li, a");
        return [...copy].some((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return false;
          return r.left < b.right - b.width * 0.25 && r.right > b.left + b.width * 0.25 && r.top < b.bottom - b.height * 0.05 && r.bottom > b.top;
        });
      }, i);
      expect(overlap, `scene ${i}`).toBe(false);
    }

    // closing composition: the travelling bottle has landed in the set, same size as the others
    await toUnit(page, HOLD[3]);
    expect(await alpha(page, "[data-final]")).toBe(1);
    const sizes = await page.evaluate(() => {
      const tiles = [...document.querySelectorAll("#okusi [data-set] [data-tile] img")].map((e) => e.getBoundingClientRect().height);
      const m = document.querySelector("#okusi [data-mover]")!.getBoundingClientRect().height;
      return [...tiles, m].map(Math.round);
    });
    expect(sizes).toHaveLength(4);
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(3);
    await expect(page.locator("#okusi [data-final]").getByRole("link", { name: /pogledaj liniju/i }).first()).toBeVisible();

    // fast jump to the end of the page and back into the first scene
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(400);
    await toUnit(page, 0.1);
    expect(await alpha(page, "[data-copy]", 0)).toBe(1);
    expect(await photos(page)).toEqual([1, 0, 0]);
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
    expect(await alpha(page, "[data-copy]", 0)).toBe(1);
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
