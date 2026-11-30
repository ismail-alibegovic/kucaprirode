# Product & brand asset audit

Source of truth: kucaprirode.ba. The complete media library was enumerated through the public
WordPress REST API (`/wp-json/wp/v2/media`, 304 files) and every candidate was inspected visually.

## 1. What exists

| Asset family | Files | Max size | Background | Fruit baked in | Label market | Verdict |
|---|---|---|---|---|---|---|
| Logo (shield) | `2023/05/logo-kuca-prirode.png` | 220×201 | transparent | — | BA | usable up to ~80 px; **no vector logo exists** |
| Premium 720 ml glass packshots (2026) | `2026/09/*-720.jpg` | 722×1000 (Borovnica 969×1343) | white | **yes** (fruit overlaps label & base) | BA | catalogue pages only; not suitable for a rotating/anchored hero bottle |
| PET Premium 330 ml (2026) | `2026/09/*-PET-330.jpg` ×6 (Jabuka, Aronija·Borovnica·Ribizla, Naranča, Jagoda, Banana, Chilla Vanilla) | **400×600** (bottle 168×570 px) | white | **no** | BA | **chosen signature bottle**: identical silhouette across flavours (mask IoU 0.98–0.996), clean, current packaging |
| HoReCa Premium 200 ml (2019 JPG) | `2019/04/*-200ml*.jpg` | 709×1000 | white | yes | BA | catalogue only |
| HoReCa Premium 200 ml (2024 PNG) | `2024/10/*-200ml.png` | 709×1000 | transparent | yes | **SI ("hiša narave")** | **excluded** — Slovenian labels |
| Studio composite, 3 × 200 ml on set with fruit (2023) | `2023/06/naslovna-slika-2023.jpg`, `…-mob2023.jpg` | 1920×1117 / 1242×1117 | grey studio set with floor reflections | separate fruit beside bottles | BA | **chosen hero photograph** (closest brand equivalent to the reference's studio hero) |
| Same composite (2024) | `2024/10/naslovna-slika*.jpg` | 1920×1117 | grey set | — | **SI** | excluded |
| PET 750 ml (2025) | `2025/05/PET-*-2025.png` | 780×1000 | transparent | yes | BA | catalogue only |
| Detox 500 ml | `2023/10/Detox1-4.png` | 780×1000 | transparent | no | BA | clean; candidate for a later scene |
| Ice tea 250 ml | `2025/02/*.png` | 780×1000 | transparent | yes | BA | catalogue only |
| ADDA 1 L | `2023/06/ADDA-*.png` | 709×1000 | transparent | slight | BA | catalogue only |
| Car prirode 750 ml | `2026/09/CAR-*.jpg` | 709×1000 | white | yes | BA | catalogue only |
| Line banners | `*/naslovna-*.jpg` | 1920×1080 | white composites | yes | BA | not editorial photography (flat composites) |
| Fruit photography | `2019/04/sliced-fruits.jpg` (1920×1294), `od-cega-pravimo.jpg`, `1-*.png` (200×200) | — | light grey / transparent | — | — | sliced fruit usable for later editorial scenes; the 200 px cutouts are too small |
| Generic stock ("juice-bar-*", "juice-flavors-*") | 2019/2023 | ≤1920 | — | — | — | **excluded** (unbranded stock bottles) |
| Plant photo | `2019/05/KUCA-PRIRODE.jpg` | 900×422 | — | — | — | too small for full-bleed |

## 2. Processing done in this phase

| Output (`public/kp/`) | From | Processing |
|---|---|---|
| `hero-set-desktop.webp` 2820×840 | `naslovna-slika-2023.jpg` | Set surfaces graded from neutral grey to a rose wall / lilac floor (only pixels with chroma < 26 and luma > 95 are re-tinted, luminance preserved, so bottles, labels, fruit and reflections keep their original colour). The empty wall/floor was extended 900 px to the left with the row-average set colour + matching grain, so the bottles can sit right of the headline as in the reference. Cropped to rows 230–1070. |
| `hero-set-mobile.webp` 1242×1117 | `naslovna-slika-mob2023.jpg` | same grade |
| `pet-{aronija,jagoda,jabuka,naranca,banana,chilla-vanilla}.webp` 400×600 | `*-PET-330.jpg` | Edge-connected flood-fill cut-out with soft alpha ramp; **no trimming**, so every bottle shares the same canvas. Jagoda offset 1×2 px to register with the others (IoU 0.991). |

## 3. Missing or insufficient assets (blocking exact fidelity)

| # | Needed | Why | Impact today |
|---|---|---|---|
| 1 | **3D turn sequence of the PET 330 ml bottle** for each featured flavour (≈36–100 frames, transparent PNG/WebP, ≥1400 px tall, consistent studio lighting) — or a textured glTF of the bottle with front+back label art | The reference changes flavour inside a pre-rendered 3D turn (Lottie frame sequence). Without it the label change is done with a bottom-up refill of the identical silhouette | Transition mechanics differ at the upright midpoint (p 11–15) |
| 2 | **High-resolution PET 330 ml packshots** (≥1600 px tall, bottle only, no fruit) | Current files are 400×600; the bottle is displayed at ~640 px → 1.1× upscaling at 1440×900, ~1.35× at 1920×1080 | Slight softness on large screens |
| 3 | **Original studio hero photograph** at ≥3000 px wide (or a new studio shoot: bottles on plinths, coloured set, as in the reference) | The 2023 composite is 1920 px wide with bottles ~470 px tall; enlarging them to reference scale (~65 % of viewport height) needs ~1.3× upscale at 1080p | Hero bottles are smaller than the reference (~55 % vh) to keep them sharp |
| 4 | **Vector logo** (SVG/AI) | Only a 220×201 PNG exists | Logo limited to small sizes; no large logotype moments (the reference's giant letter-column scene needs it) |
| 5 | **Back-label photography** of featured products | Needed for any turn | — |
| 6 | Lifestyle photography (hand holding bottle, flat-lays, plant/orchard in Tarčin) | Reference sections 4–7 are photographic | Later phases |
| 7 | Verified social-media profiles | None published on kucaprirode.ba | Footer will not show social links until provided |

## 4. Verified content used in Phase 2

* Aronija · Borovnica · Crna ribizla, PET Premium 330 ml — "Sok nastao cijeđenjem svježih bobica
  aronije, borovnice i crne ribizle, sa dodatkom soka od grožđa i jabuke. Nefiltriran, pasterizovan i vruć
  punjen u specijalnu PET ambalažu." Sastav: (aronija, borovnica, crna ribizla) 52 %, (jabuka i grožđe) 48 %.
* Jagoda, PET Premium 330 ml — "Sok napravljen mljevenjem svježih plodova jagode, sa dodatkom cijeđenog
  soka od grožđa i jabuke, koji mu daju žitkost, slatkoću i kiselost … Pasterizovan je i nefiltriran."
  Sastav: 55 % mljevena jagoda, 45 % cijeđeni sok grožđa i jabuke.
* Line statement: "Prirodni voćni sokovi u pakovanjima od 330 ml … Pasterizovani i vrući punjeni u
  specijalnu PET ambalažu. Nemaju konzervansa ni zaslađivača."
