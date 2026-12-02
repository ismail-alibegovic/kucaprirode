# Premium showcase — connected scroll scene

Files: `src/components/kp/Story.tsx`, `src/motion/config.ts` (`STORY`), stage CSS at the end of
`src/app/globals.css`, `src/components/kp/FruitArt.tsx` (colour shape and line drawing are now separate layers),
hero group in `src/components/kp/Hero.tsx`.

Recordings (production build): `scroll-desktop-1440.mp4`, `scroll-mobile-390.mp4`.
Comparison: `aronija-jagoda-vs-reference.jpg` (top: kmbch.webflow.io, bottom: this site, same moments).

## How the reference does the rotation
`kmbch.webflow.io` scrubs a Lottie file (`kombucha-bottle.json`, 6.5 MB) with Webflow IX2. The Lottie holds
**128 pre-rendered PNG frames (388×680)** of a 3D bottle turning. The flavour label changes while the bottle's
**back label** faces the camera, so a hybrid label is never visible. It is a 3D render sequence, not a
transform of a photograph.

## What exists for Kuća prirode
The official media library (kucaprirode.ba, 304 files, checked again) holds only **frontal packshots**, one
angle per flavour. There are no back-label photos, no turntable sequences and no 3D models. A believable
turn that shows the back label therefore **cannot** be built from the existing material. It is not faked
(no `rotateY` squashing, no invented back label).

## What was built with the existing material
* One bottle stays in the centre for the whole section and dominates the frame (76 svh desktop).
* Layers, back → front: background, fruit colour shape, fruit line drawing, **giant name**, bottle, copy.
  The name crosses the bottle at its **neck** (narrowest part), so at most about one letter is covered.
* Description and the `200 ml` spec list sit on the edges and swap sides per flavour.
* Rhythm per flavour: a **hold** of 1.1 units (1 unit = 76 svh desktop / 66 svh mobile), fully composed and
  readable, then a **0.85-unit transition** (≈ 65 / 56 svh of scroll). Outgoing layers leave gradually over
  the first half; nothing is empty for more than ≈ 0.04 unit.
* Transition: the bottle swings in plane from one lean through upright to the opposite lean (a 2D rotation of
  the photo, no fake depth). At the upright moment there is **one swap instant**: the photo is exchanged
  (no cross-fade), the next background opens from behind the bottle, the next fruit shape grows out of it
  and the next name rises behind it. Outgoing name, copy and drawing are fully gone before that instant.
* The last flavour (Ananas) shrinks into its slot in the closing four-bottle composition.
* Scrub is direct (`scrub: true`, no snapping, no time-based tweens), so the frame is always a function of the
  scroll position. Lenis only smooths the scroll itself.

## Verified
* Playwright (`tests/site.spec.ts`, 5 viewports): exactly one bottle photo is visible, at full opacity, at every
  sampled position (0.04-unit steps forward and backward through Aronija → Jagoda); every hold is readable;
  copy is never covered by the bottle; the landed bottle matches the set size; the hero group appears only
  when complete.
* Wheel input, desktop and mobile: 0 hybrid frames in about 280 samples (slow, fast, reverse). The frame at a given
  scroll position is identical when reached forwards or backwards. When scrolling stops, the scene stops.

## Material needed for a true turn like the reference
| # | Material | Spec |
|---|---|---|
| 1 | **Turntable render sequence** of the 200 ml glass bottle per flavour (or one sequence per pair, with the label change on the back side) | 60–120 frames, 180–360°, transparent PNG/WebP, ≥ 1400 px tall, identical camera and lighting for all flavours |
| — | *or* a **textured 3D model** (glTF/GLB) of the bottle | glass, cap and liquid materials; front **and back** label artwork per flavour as textures |
| 2 | **Back-label artwork or photos** (needed for either option) | print PDF or flat scans of the real back labels; no text should be invented |
| 3 | Higher-resolution frontal packshots | ≥ 2000 px bottle height. The current 1000 px bottle is shown at up to 760 px, so it is slightly soft on 2× screens |
| 4 | Vector logo (SVG/AI) | only a 220 px PNG exists |

With item 1, the existing timeline can play the frame sequence instead of the in-plane swing. Swap instant,
holds, layers and copy positions stay as they are.

## Mobile platform layer
* `viewport-fit=cover`; gutters, bottom copy, closing set, menu and footer are padded with `env(safe-area-inset-*)`.
* Sticky stage is `100dvh` (fallback `100svh`), so it tracks the visible area while the URL bar collapses;
  bottle size stays `svh`-based so it does not jump.
* No tap highlight; `touch-action: manipulation` on tappable elements; controls are not selectable on long-press;
  `:active` press feedback (scale 0.97, 120 ms) because hover effects are pointer-only; menu button is 44 px.
* `theme-color` matches the white mobile header; `color-scheme: light` (the site has no dark theme).
