# Phase 5 — glass Premium bottles as the signature product

Direction from the client: the special (signature) animations use the **glass Premium 200 ml bottles shown
in the hero**; the remaining products get lighter motion on other sections and pages. All material comes
from kucaprirode.ba.

## Clean glass bottles (`public/kp/glass-{aronija,ananas,jagoda,visnja}.webp`)
The official 200 ml packshots (`2019/04/*-200ml*.jpg`, `2023/05/VISNJA-200ml.jpg`, 709×1000 / 567×800)
have fruit composited over the **lower-right** edge of the bottle. The official studio composites
(`2023/06/naslovna-slika-2023.jpg`, `…-mob2023.jpg`) contain the **same bottle renders** with the fruit
placed on the **lower-left**. Method (`scratchpad tools/glassfix.py`, documented here):

1. Locate each bottle in the composite by normalised cross-correlation over scale and position
   (Aronija 0.985, Ananas 0.975, Jagoda 0.989, Višnja 0.981 — i.e. identical renders).
2. Build the bottle silhouette by mirroring the unoccluded left edge around the cap centre (the glass
   bottle is rotationally symmetric).
3. Keep every packshot pixel; only where fruit covers the bottle (inside the silhouette, lower right,
   strong difference to the aligned composite) take the pixel from the aligned composite, feathered 3 px.
4. Normalise to a 420×1040 canvas, bottle 1000 px tall. Silhouette IoU between flavours 0.982–0.985,
   which is what allows the in-place refill.

No packaging was redrawn or invented; the filled strip (base glass + lower label edge) comes from the
brand's own render at ~2× upscale, visible only on close inspection.

## Storytelling stage (homepage) — reference a-7 mapped 1:1 (p 0–100)
| p | Event |
|---|---|
| 0–3 | Aronija group rises 60→0, art 0.95→1 |
| 2–30 | bottle tilt +24° → 0 (p12) → −22° (p24) → 0 (p30) |
| 6–12 / 12–20 | Aronija out / Jagoda in, background lilac → rose, art 16–20 |
| 11–15 | refill Aronija → Jagoda |
| 24–28 / 28–36 | Jagoda out / Ananas in, background → yellow, art 34–36 |
| 26–36 | bottle shifts right 45 % (12 % mobile) |
| 27–31 | refill Jagoda → Ananas |
| 40–43 | Ananas copy and bottle leave |
| 30–68 | four letter columns ("KUĆA") with bottles scroll in from opposite directions (ease-in) and settle |
| 50–68 / 77–92 | background → white → warm cream |
| 66–74 | the four glass bottles rise |
| 92–100 | HoReCa Premium copy lands, columns drift apart |

## Light motion elsewhere
Sections after the stage and all inner pages use only the reference's secondary vocabulary:
line slide-in (x 40 → 0, 700 ms, 100 ms stagger), offset image parallax, batched product-card rise and CSS
hovers. No pinning, no scroll-jacking.
