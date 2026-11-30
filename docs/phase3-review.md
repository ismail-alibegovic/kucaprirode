# Phase 3 — visual verification (approval checkpoint)

Scope implemented: navigation, hero composition, hero load choreography, hero scroll exit, transition into
the first flavour scene (Aronija) and the first flavour change (Aronija → Jagoda). Nothing else on the
homepage has been rebuilt; inner catalogue pages are unchanged until approval (Phase 5).

## Evidence

| What | File |
|---|---|
| Reference vs rebuild, 9 identical states, 1440×900 | `phase3/sheet-1440x900.jpg`, `phase3/side-by-side/sbs-1440x900-*.jpg` |
| Same, 390×844 | `phase3/sheet-390x844.jpg`, `phase3/side-by-side/sbs-390x844-*.jpg` |
| Rebuild only, 1920×1080 states | `phase3/rebuild/kp-1920x1080-*.jpg` (reference at 1920 in `reference/screens/1920`) |
| Side-by-side video, identical scripted session (load → cursor → CTA hover → slow scroll → stop at mid-transition 2.5 s → continue → reverse to top → fast down → fast up) | `phase3/video/sbs-1440.mp4`, `phase3/video/sbs-390.mp4` (mobile also opens/closes the menu) |
| Rebuild-only recordings + phase timestamps | `phase3/video/kp-1440.mp4`, `kp-390.mp4`, `kp-*.txt` |

States (p = reference progress, 1 % = 1/6 viewport): 01 hero at +650 ms, 02 entrance done, 03 hero half
scrolled away, 04 p 3 flavour 1 settled, 05–09 the flavour change at 10 / 25 / 50 / 75 / 100 % of its
observed range (p 6 → 20).

## Measured behaviour (automated, `tests/site.spec.ts`)
* Hero lines enter sequentially (line 1 leads line 4 by > 25 % opacity during the entrance), all reach 1.
* p 3: flavour 1 visible, flavour 2 hidden. p 12: both hidden (upright midpoint). p 20: flavour 2 visible,
  refill 100 %. Reverse to p 3 restores flavour 1 and empties the refill. Jump to page end and back to
  p 20 gives the correct state (no stale tweens).
* Reduced motion: all copy visible, static compositions, no scroll-driven motion.
* No console errors, no horizontal overflow at 1440 and 390.
* Frame timing while wheel-scrolling through the transition (headless Chromium): median 16.7 ms,
  p95 17.2 ms, 0 frames > 33 ms, 0 long tasks, at both 1440×900 and 390×844.

## Matches the reference
* Section order and mechanics: static hero that scrolls away natively over a sticky storytelling stage;
  one anchored bottle; copy groups out with y −40 / in from +40; art 0.95↔1; background colour change in
  the same p windows (6–12 out, 12–20 in, 16–20 art, 20–24 rest).
* Hero: full-bleed studio set photograph, condensed uppercase headline with ghost brand line, single black
  button bottom-left, transparent nav with three links left and logo right; a-18 entrance timings.
* Typography system: Archivo Expanded 700 146 px names (−4 px), Archivo Condensed headline 80/70 →
  68/55 → 54/46, 32 px condensed "330 ml", 16 px spec rows with 1 px rules.
* Composition rhythm: flavour 1 name top-left / copy left / specs bottom-right; flavour 2 copy top-right /
  name crossing the bottle / specs bottom-left. Mobile: names top, specs under the name, ml bottom-right.
* Button hover (cover slides up 500 ms, text flips 200 ms). No cursor parallax, floating or preloader —
  the reference has none.

## Remaining visual differences
1. **Flavour change mechanism** — reference: 3D turn (back label) from a pre-rendered sequence;
   rebuild: tilt through upright + bottom-up refill of the identical PET silhouette. Needs asset #1.
2. **Hero product scale** — reference bottles ~70 % of viewport height; rebuild ~55 % to stay sharp
   (source photo 1920 px). Needs asset #3.
3. **Hero set** — the reference is a styled set (plinths, one bottle lying down). The available brand
   photo is a flat studio floor; it was colour-graded, not restaged.
4. **Bottle sharpness** — PET 330 sources are 400×600; rendered at ~1.1× (1440) / 1.35× (1920).
   Needs asset #2.
5. **Tablet portrait (768–991 px)** uses the stacked mobile hero (copy above photo). The reference keeps a
   full-bleed photo; with the available wide 3-bottle photo the bottles would collide with the headline.
6. **Logo** is the small raster shield (no vector exists); the reference uses a large logotype.
7. Scroll smoothing: the reference is native scroll + IX2 smoothing 90; the rebuild uses Lenis + scrub 0.6.
   Inertia is similar but not identical; can be tuned on request.

## Missing / insufficient assets
See `product-asset-audit.md` §3: 3D turn sequences (or glTF + back labels) for PET 330 ml, high-resolution
bottle-only packshots, original or new studio hero photography, vector logo, lifestyle photography,
confirmed social profiles.

## Preview
No isolated preview deployment was created (production must not be touched). Run locally on branch
`claude/kmbch-rebuild`: `npm install && npm run build && npm start`.
