# Kuća prirode — web redesign proposal

Art-directed, motion-led redesign of [kucaprirode.ba](https://kucaprirode.ba) built with
Next.js (App Router), TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText) and Lenis.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Quality gates:

```bash
npm run lint
npm run typecheck
npm run build && npm run test:e2e   # Playwright, desktop + mobile projects
```

## Structure

| Path | What |
|---|---|
| `src/app` | Routes: `/`, `/proizvodi`, `/proizvodi/[linija]`, `/proizvodi/[linija]/[proizvod]` (50 static product pages), `/gdje-kupiti`, `/kontakt` |
| `src/data/products.ts` | Verified catalogue: 8 lines, 50 products, company & distribution info |
| `src/components/home` | Homepage scenes: Hero, FlavorScene (pinned master timeline), Collection (horizontal), Story, WhereToBuy, Finale |
| `src/components/layout` | Preloader, Header + overlay menu, Footer |
| `src/components/providers/SmoothScroll.tsx` | Lenis ↔ ScrollTrigger sync, route-change reset |
| `src/lib/gsap.ts` | Plugin registration, shared easings and media queries |
| `src/i18n` | Locale config (bs default, en/sl prepared) and dictionaries |
| `docs/ANIMATION_MAP.md` | Reference analysis of KMBCH and the full animation map |
| `docs/ASSETS.md` | Asset library, cutout method, content verification notes |

## Internationalisation
Bosnian is served at the root. `src/i18n/config.ts` lists `bs`, `en`, `sl`;
dictionaries share one typed shape so a `[lang]` segment can be added without
touching components. Product copy is Bosnian-only until translations are supplied.

## Accessibility & performance
* `prefers-reduced-motion` → no smooth scroll, no scroll-jacking, static flavour panels.
* Skip link, focus styles, semantic headings, `aria-live` flavour counter, Esc closes the menu.
* All pages statically generated; WebP cutouts with intrinsic sizes (no layout shift);
  one variable font (Archivo, `wdth` axis) via `next/font`.
