# Motion specification

Units
* **p** = normalised scroll progress of the storytelling section, in % (IX2 `SCROLL_PROGRESS`).
  At 1440×900, p = (scrollY − 0.75 vh) / 16.67 vh; 1 % ≈ 150 px. Hero occupies scrollY 0 → 1 vh.
* Time-based values in ms. Easing names: IX2 `ease` = CSS `ease`; IX2 `easeOut` = quad-out applied
  between the two keyframes of a pair; IX2 smoothing 90 adds inertia on top (≈ a 0.9 lerp per frame).

## A. Reference (KMBCH) — measured

### A1. Hero load (time-based, `a-18`)

| Element | Type | Start | End | Transform | Easing | Mobile |
|---|---|---|---|---|---|---|
| Background photo | load | image decode | — | none (appears) | — | photo moves into a 480 px box below the text |
| Headline line 1–5 | time | 0/100/200/300/400 ms | +700 ms | x 40→0 px, opacity 0→1 | ease | same |
| CTA | time | 600 ms | 1300 ms | x 40→0 px, opacity 0→1 | linear | full width |
| Nav | load | first paint | — | none | — | burger |

### A2. Hero → first product (scroll)

| Element | Type | Range | Transform | Notes |
|---|---|---|---|---|
| Hero section | native scroll | scrollY 0 → 1 vh | translates up at 1:1 | z-index above the sticky scene; nothing inside animates |
| Sticky scene background | static | — | `#F9E2FF` | already visible below the hero |
| Flavour-1 group (name, copy, specs) | scrub | p 0 → 3 | y +60→0 px | opacity already 1 → it rises with the scroll as the hero clears |
| Berry art 1 | scrub | p 0 → 3 | scale 0.95→1 | |
| Bottle | scrub | p 0 → 2 | static at frame 0 (tilted ≈ +25°, label front) | rises with the sticky container |
| Rest | — | p 3 → 6 | nothing moves | natural moment of rest (≈ 450 px) |

### A3. Flavour 1 → Flavour 2 (scroll)

| Element | Range (p) | Transform | Easing |
|---|---|---|---|
| Bottle (Lottie) | 2 → 24 | frames 0→43: tilts from ≈ +25° through upright (back label at ≈ p 12) to ≈ −25° showing the next label | easeOut per pair, smoothing 90 |
| Group 1 (name/copy/specs) | 6 → 12 | opacity 1→0, y 0→−40 px | easeOut |
| Berry 1 | 6 → 12 | opacity 1→0, scale 1→0.95 | easeOut |
| Background | 12 → 20 | `#F9E2FF` → `#FFD7D6` | easeOut |
| Group 2 | 12 → 20 | opacity 0→1, y +40→0 px | easeOut |
| Berry 2 | 16 → 20 | opacity 0→1, scale 0.95→1 | easeOut |
| Rest | 20 → 24 | nothing moves | |

Measured at 1440×900 (scrollY px): group 1 holds 1125–1575, fades 1575→2475; group 2 enters
2475→3600; background changes 2475→3600; group 2 holds 3600–4050.

### A4. Flavour 2 → 3 (for later phases)
Same structure: out p 24→28, in p 28→36, berry 3 in 34→36, background → `#FFF9C2` (28→36),
bottle frames 43→99 (24→36) **and** bottle x 0→45 % (26→36). Group 3 holds 36→40, everything incl.
bottle fades by p 43, then the letter columns take over (p 30→70).

### A5. Hovers / nav (time)
| Element | Duration | Transform | Easing |
|---|---|---|---|
| Button | 500 ms | black cover y 0→−100 %; text colour 200 ms | ease |
| Nav link | 300–400 ms | colour → 60–75 % ink | CSS |
| Logo | 300 ms | scale 1→1.1 | CSS |
| Burger | 500 ms | Lottie 0→50, label fade | ease |

**Not present in the reference:** cursor parallax, idle floating, preloader, page-wide char splitting,
magnetic buttons. They are not implemented in the rebuild.

## B. Kuća prirode adaptation — Phase 2 scope (hero + first transition)

All scroll values use the same p scale (1 % = 16.67 vh) so timings track the reference 1:1.
Implementation: one GSAP master timeline (`scrub`, labels per phase) with nested timelines per element
group; Lenis drives scroll and feeds ScrollTrigger; parameters live in `src/motion/config.ts`.

| Scene | Element | Type | Start | End | Transform | Easing | Dependency | Mobile (<768) |
|---|---|---|---|---|---|---|---|---|
| Hero | Headline lines 1–5 | time | 0/100/200/300/400 ms after first paint of the photo | +700 ms | x 40→0, opacity 0→1 | `ease` (cubic-bezier .25,.1,.25,1) | photo `decode()` (max 1200 ms wait) | same |
| Hero | CTA pair | time | 600 ms | 1300 ms | x 40→0, opacity 0→1 | linear | headline | stacked, full width |
| Hero | Nav | load | first paint | — | none | — | — | burger + full-screen list |
| Hero | Section | native | 0 | 1 vh | none (scrolls away) | — | z-index above stage | same |
| Stage | Flavour-1 group | scrub | p 0 | p 3 | y 60→0 px | power1.out | hero exit | same |
| Stage | Fruit art 1 | scrub | p 0 | p 3 | scale .95→1 | power1.out | | same |
| Stage | Bottle tilt | scrub | p 2 | p 24 | rotate +24° → 0° (p 12) → −22° | power1.inOut | — | ±16° |
| Stage | **Bottle refill** (label change) | scrub | p 11 | p 15 | next bottle revealed bottom→top inside the same silhouette (clip-path, soft 6 % edge) while upright | none | bottle upright window; both groups invisible | same |
| Stage | Flavour-1 group | scrub | p 6 | p 12 | opacity 1→0, y 0→−40 | power1.out | | same |
| Stage | Fruit art 1 | scrub | p 6 | p 12 | opacity 1→0, scale 1→.95 | power1.out | | same |
| Stage | Background | scrub | p 12 | p 20 | Aronija `#F1E3F5` → Jagoda `#FFD9D4` | none | | same |
| Stage | Flavour-2 group | scrub | p 12 | p 20 | opacity 0→1, y 40→0 | power1.out | | same |
| Stage | Fruit art 2 | scrub | p 16 | p 20 | opacity 0→1, scale .95→1 | power1.out | | same |
| Stage | Rest | — | p 20 | p 24 | — | — | | — |
| Stage | Prototype end | — | p 24 | p 28 | unpinned; next section placeholder | — | | — |

### Deviation from the reference (needs an asset decision — see `product-asset-audit.md`)
The reference hides the label change inside a pre-rendered 3D turn. No 3D renders or turn sequences of
any Kuća prirode bottle exist, and faking a Y-axis turn by squashing a photo is excluded. The rebuild
therefore keeps the single anchored bottle and the same tilt choreography, and changes the flavour by
**refilling the identical PET 330 ml silhouette from the bottom up** at the upright midpoint (p 11–15),
when both text groups are invisible — the same moment the reference shows the back label. With a
36-frame turn sequence per flavour the refill would be replaced by a frame-scrubbed turn without any
other timeline change.
