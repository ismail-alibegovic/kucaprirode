# KMBCH reference analysis

Source: https://kmbch.webflow.io/ — inspected 30 Nov 2026 in headless Chromium (Playwright 1.63).

## Method

| Evidence | Where |
|---|---|
| Live browser recordings (load, cursor sweep, hover, slow scroll, stop mid-transition, reverse, normal scroll to end, fast up/down, nav toggle) at 1920×1080, 1440×900, 1280×800, 768×1024, 390×844 | `docs/reference/video/kmbch-*.mp4` + `*-timeline.txt` (timestamps of each phase) |
| Screenshots every 0.5 viewport down the whole page, per viewport | `docs/reference/screens/<width>/` (244 files) |
| Frame strips (load sequence, slow scroll into first product) | `docs/reference/frames/` |
| Webflow Interactions 2.0 definitions, decoded from the published `webflow.js` (`Webflow.require('ix2').init(...)`) | `docs/reference/kmbch-ix2-keyframes.txt` |
| Measured element geometry / opacity / transform / background every 225 px of scroll at 1440×900 | `docs/reference/kmbch-scroll-samples-1440x900.txt` |
| DOM tree and CSS rules (`kmbch.webflow.*.css`) | summarised below |

Nothing in this document is assumed; values come from the IX2 config, computed styles or the recordings.

## Technology

* Webflow site, jQuery 3.5, Webflow IX2. **No WebGL.** No smooth-scroll library (native scroll).
* The rotating bottle and the rotating six-pack are **Lottie files containing pre-rendered 3D frame
  sequences** (`kombucha-bottle.json` 6.5 MB, `kmbch-pack-60.json` 5.7 MB), driven frame-by-frame by
  scroll progress (`PLUGIN_LOTTIE` actions). The burger icon is also a Lottie (3 KB).
* Fonts: **Archivo Expanded** (body 16/24, product names) and **Archivo Condensed** (hero headline,
  volumes). Text colour `#0A0A0A`.
* Webflow badge bottom-right (platform artefact, not part of the design).

## Page structure (desktop 1440×900, total height 21 374 px)

| # | Section | Height | Notes |
|---|---|---|---|
| 1 | Navbar (absolute, transparent) | — | 3 text links left (Tastes / KMBCH Set / Benefits), logotype right; 24 px padding |
| 2 | Hero | 100vh | full-bleed studio photograph (pink wall, lilac floor, 5 bottles on lilac plinths, one lying); headline block left |
| 3 | `kmbch-section` (sticky storytelling) | **1700vh** | sticky container 100vh, max-width 1280, centred; contains the flavour scenes (Chokeberry → Strawberry → Ginger), the giant KMBCH letter columns with bottles, the six-pack Lottie and the "KMBCH Set" copy. Background colour is animated. |
| 4 | Live Happy / Drink Healthy | ~2 vh | editorial two-image grid with offset parallax (`a-6 Gallery`) |
| 5 | Say No More | ~1.5 vh | headline + large studio photo + small photo |
| 6 | No Marketing Jargon | 100vh | full-bleed lime band, oversized lying bottle bleeding off left edge |
| 7 | Why Not Try Right Now? | 100vh | full-bleed photo of a hand holding the bottle, 3-line headline, button |
| 8 | Footer | ~25vh | black; logotype, 3 links, white button, "Made by" line |

## Hero (desktop)

* `hero-section` 100vh, `overflow:hidden`, z-index 999 (it sits above the sticky section while scrolling away).
* Background: one `<img>` `object-fit:cover; object-position:50% 0%`.
* Content box: `padding-top:140–166px`, `padding-bottom:130px`, `justify-content:space-between` → headline
  top-left, CTA bottom-left. Left edge 80 px at 1440.
* Headline: 5 separate block elements, **Archivo Condensed, uppercase, 68 px / 55 px** (80/70 above 1440),
  letter-spacing −4 px, max-width 10ch. First line ("KMBCH") at 14 % opacity (brand word as a ghost line).
* CTA: 150×56 black rectangle (no radius), 18/26 text; hover = a black cover layer slides up −100 % in
  500 ms `ease` while text colour flips in 200 ms (`a-16`/`a-17`).
* Product scale: bottles occupy ~55–80 % of the viewport height on the right half.
* **No pinning, no parallax, no scroll-out animation** on the hero: it scrolls away at native speed while
  the lilac sticky section (already behind it) is revealed.

### Hero entrance (observed + IX2 `a-18`, trigger `SCROLL_INTO_VIEW` on `.hero-content-box`, fires on load)

| t (ms) | element | animation |
|---|---|---|
| 0 | page | white; nav text renders ~1.0 s after navigation start (network/font) |
| ~1300–1700 | background photo | appears as the image decodes (no tween) |
| 0 → 700 | headline line 1 | x +40 px → 0, opacity 0 → 1, `ease` |
| 100 → 800 | line 2 | same |
| 200 → 900 | line 3 | same |
| 300 → 1000 | line 4 | same |
| 400 → 1100 | line 5 | same |
| 600 → 1300 | CTA | x +40 px → 0, opacity 0 → 1, linear |

## Sticky storytelling section (`a-7 Scroll First NEW`, desktop)

Mapping measured at 1440×900: **IX2 progress p (%) ≈ (scrollY − 0.75 vh) / 16.67 vh**, i.e. 1 % ≈ 150 px.
The hero ends at scrollY = 1 vh; the section's content is fully settled at p = 3 %.

Layout inside the sticky container (1200 px content width at 1440):
* Bottle (Lottie) 388×680 px, centred, top 110 px → about **75 vh tall**, the single dominant object.
* Product name: Archivo Expanded **146 px**, tracking −4 px, ~974 px wide — the bottle crosses it
  (bottle in front of the word).
* Description: max 22ch, 16/24, under the name (60 px gap) on the left.
* Spec column: max 220 px, right-aligned to the container, bottom; "330 ml" in Condensed 32 px/600, then
  3 rows of 16 px text separated by 1 px `rgba(0,0,0,.24)` rules with 16 px padding.
* Decorative "berry" art: one SVG per flavour (~946×719), flat fruit silhouette in the flavour colour plus
  fine black line drawing (flowers / seeds / leaves), centred behind the bottle.
* Each flavour has its **own composition**: Chokeberry = name top-left, copy left, specs bottom-right;
  Strawberry = copy top-right, name mid-right (`heading-two` right-aligned, margin-top 60), specs left;
  Ginger = copy top-left, name bottom-left, specs right.

### Flavour transition mechanics
* Text + specs for a flavour are one group (`.bottle-N`) and the art is `.berry-N`.
  Out: opacity 1→0 and y 0→−40 px; art scale 1→0.95. In: opacity 0→1, y +40→0; art 0.95→1.
* The bottle is **never swapped**: it is one Lottie turning continuously (frames 0→43 over p 2–24 %,
  43→99 over 24–36 %). The turn exposes the back label exactly while the text groups are invisible,
  which hides the label change.
* Background colour interpolates between flavour colours during the same window.
* All tweens are scroll-scrubbed with IX2 smoothing 90 (heavy inertia), easing `easeOut` per keyframe pair.

## Mobile (390×844)

* A different section (`kmbch-section-mobile`) driven by `a-12 Scroll First MOBILE` — same keyframes for
  flavours 1–3 with the bottle shifting only 12 % instead of 45 %, letter columns move ±150 %.
* Hero on mobile: white background, headline 54/46 px (−3.5 px tracking) with a 60 px left indent,
  a separate 480 px tall product image box below, full-width CTA.
* Product names 58–68 px; descriptions hidden; specs condensed into a 12ch column.
* Navigation becomes a burger (Lottie icon) opening a white full-screen list with 32 px links
  (open 500 ms `ease`).

## Interaction inventory

| Type | Where |
|---|---|
| Page-load (time) | hero headline stagger + CTA (`a-18`) |
| Scroll-scrubbed | sticky section (`a-7` / `a-12`), gallery parallax (`a-6`) |
| Scroll-triggered time-based | none besides `a-18` |
| Continuous ambient | **none** (no floating, no loops) |
| Hover | buttons (cover slide), nav links (colour .3–.4 s), logo scale 1.1 (.3 s) |
| Cursor-responsive | **none** |
| Navigation | burger Lottie 0→50 frames, "Close" label fade 500 ms |
