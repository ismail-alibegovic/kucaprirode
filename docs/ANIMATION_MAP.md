# Reference analysis & animation map

## 1. KMBCH (kmbch.webflow.io) — what was inspected
Inspected live with Playwright (1440×900 and 390×844, 14 / 8 scroll positions) and
from the 27-frame screen recording supplied with the brief.

| Observation | Measured / seen |
|---|---|
| Stack | Webflow + jQuery + Webflow IX2 interactions (no WebGL) |
| Type | **Archivo Expanded** (display, product names) + **Archivo Condensed** (volumes, specs) |
| Page height | 21 374 px desktop, 23 331 px mobile |
| Signature section | one `sticky-container`, 15 300 px tall (≈17 viewports) for 4 flavours |
| Hero | studio photo set (pink wall, lilac floor, plinths), 5-line uppercase headline left, single black CTA |
| Flavour scene | flat pastel background per flavour; oversized lowercase name; bottle tilted ±25°, turns around its Y axis (back label visible mid-turn) while everything else fades; organic flat blob + black line doodle per fruit; description left, "330 ml" + hair-line spec list right |
| Composition rhythm | name top-centre → middle → bottom-left; copy switches sides |
| Transitions | outgoing copy fades to ~20 % while the bottle turns; background colour interpolates; doodles draw in |
| Logo moment | giant logotype letters interleaved with bottles in staggered columns, columns move at different speeds |
| Set / pack | six-pack rendering rotates in with scale, copy enters from left |
| Editorial | "LIVE HAPPY / DRINK HEALTHY", two-image grid with offset; "SAY NO MORE"; full-bleed lime band with lying bottle |
| Close | full-bleed photo, 3-line headline, black button; minimal black footer |
| Navigation | 3 text links + logotype; no overlay |

## 2. Kuća prirode implementation map

All motion lives in client components under `src/components/**`, uses GSAP 3 +
ScrollTrigger + SplitText via `@/lib/gsap`, is created inside `useGSAP` scopes
(auto-reverted on unmount) and wrapped in `gsap.matchMedia()` so
`prefers-reduced-motion: reduce` gets static layouts. Lenis drives scrolling and
is synced through `gsap.ticker` (`SmoothScroll.tsx`).

| # | Interaction | Trigger | Duration / scroll distance | Transform | Easing |
|---|---|---|---|---|---|
| 01 | Preloader | page load, once per session | 1.6 s → wipe 0.9 s | shield scale .4→1, rot −18→0; letters yPercent 120→0 (stagger .035); counter 000→100; panel `clip-path inset(0 0 100% 0)` | back.out(1.8), expo.out, expo.inOut |
| 02 | Hero intro | `kp:intro-done` event | ≈2.6 s | blobs scale 0→1; headline lines yPercent 115→0 rot 4→0 (stagger .12); centre bottle y 60%→0, rot 14→0, scale .75→1; side bottles x ∓160/180% rot ∓40→0; fruit scale 0→1 rot −90→0; doodles stroke draw | expo.out, back.out(1.7) |
| 03 | Hero idle float | after intro | 2.6–4 s yoyo ∞ | y ±14–16 px, rot ±1.7° | sine.inOut |
| 04 | Hero cursor depth | pointermove (fine pointer) | quickTo 1.1 s | x/y = cursor × 36/26 px × depth (0.4–2.2) | power3.out |
| 05 | Hero scroll-out | `top top → bottom top`, scrub .8 | 1 viewport | centre bottle y +38%, rot −22°, scale 1.08; side bottles fly out ∓70/80%, rot ∓34/30; headline y −30% → α .2; fruit y −120%×depth | none |
| 06 | Flavour entrance (flavour 1) | `top 85% → top top`, scrub .6 | ≈0.85 vh | chars yPercent 135→0; bottle y 40%, rot 30, scale .8 → rest; blob/fruit/doodle in (separate wrapper layers) | none |
| 07 | **Flavour master timeline** | pinned `top top`, scrub 1 | (n−1)×1.15 vh + .6 vh ≈ 5.2 vh | per change: bg colour → next tint (1u); word chars out yPercent −135 (stagger .025) / in 135→0 (stagger .03); bottle **rotationY 0→90** + tilt −26° + y −16% + scale .86 → next **rotationY −90→0**, rot → ±8–10°; blob scale 1→0/0→1 with ±60–70° spin; fruit pop; doodles stroke −1/0; copy y ±40 α; progress bar scaleX; counter 01/05 | power3.in out, power3.out in, back.out(1.4–1.8) |
| 08 | Flavour layout rhythm | per flavour index % 3 | — | name top-centre / middle-right / top-left; copy & specs swap sides (desktop) | — |
| 09 | Collection horizontal | pinned, scrub .8 | track width − viewport (≈7.4 vw ×) | track x 0 → −distance | none |
| 10 | Collection panel parallax | `containerAnimation`, left right → right left | panel width | bottles xPercent 30+12i → −6−4i, rot (i−1)×14 → ×4; blob rot −30→30, scale .7→1.1 | none |
| 11 | Story headline | `top 80%` | 1.2 s | SplitText chars yPercent 120 rot 8 → 0 (stagger .022) in line masks | expo.out |
| 12 | Story mask image | `top 85% → center center`, scrub .6 | ≈0.9 vh | `clip-path inset(14% 22% round 999px) → inset(0)`; inner image scale 1.35→1 | none |
| 13 | Story steps | `top 75%` | 1–1.3 s | number/title yPercent 100→0; SplitText lines; image reveal `inset(100% 0 0 0)→0`; image parallax y −12%→12% (scrub) | expo.out, expo.inOut |
| 14 | Facts count-up | `top 85%` | 1.6 s | 0 → value | power2.out |
| 15 | Where to buy rows | `top 80%` | 1 s | rows yPercent 60→0 α; title lines yPercent 110→0 | expo.out |
| 16 | Market marquee | continuous + scroll velocity | 30 s loop | xPercent 0→−50, timeScale 1 + |velocity|/300 (≤7) | none |
| 17 | Row hover preview | pointer over row | quickTo .6 s | floating image follows cursor, cross-fades per channel | power3.out |
| 18 | Finale rows | section in view, scrub .8 | ≈2 vh | rows xPercent −28↔4 opposite directions; bottles rot ±24→∓14, y 14%→−10% | none |
| 19 | Magnetic buttons | pointermove | .5 s / release .9 s | shell 0.28×/0.38× cursor offset, label 0.14×/0.2×; fill sweeps translateY 101%→0 | power3.out, elastic.out(1,.35) |
| 20 | Menu overlay | button / Esc | 1 s open, ×1.6 close | `clip-path circle(0→150%)` from button; links yPercent 110 rot 4 → 0 (stagger .06) | power4.inOut, expo.out |
| 21 | Header | scroll direction | .6 s | yPercent 0 ↔ −130 | power3.out |
| 22 | Inner pages (`Reveal`) | mount / `top 88%` | 1–1.1 s | SplitText chars, `[data-r]` y 40 α, `[data-par]` parallax, `[data-float]` idle | expo.out |

### Robustness notes
* The flavour entrance and the master timeline animate **different wrapper layers**
  (`[data-ce]`/`[data-be]`/child svg/`[data-de]` vs. `[data-c]`/`[data-bottle]`…),
  so jumping from the footer back into the scene (menu link, fast fling) always
  resolves to the correct flavour — covered by a regression check in QA.
* `invalidateOnRefresh` on every pinned trigger; `ScrollTrigger.refresh()` after
  fonts load and after route changes; Lenis resets to 0 on navigation.
* Reduced motion: Lenis is not created, all `matchMedia` blocks are skipped, the
  flavour scene renders as static stacked panels, preloader is skipped.
