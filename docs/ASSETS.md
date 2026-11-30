# Asset library

Source: kucaprirode.ba (`/wp-content/uploads/…`), downloaded at the largest
resolution the site serves (WordPress size suffixes stripped).

```
public/
  brand/      logo.png (original shield), pogon.webp (Tarčin plant), asortiman.webp,
              voce-traka.webp, naslovna-*.webp (official line banners)
  products/
    premium/     720 ml glass  — 8 cutouts
    car/         750 ml glass  — 2
    domace/      720 ml glass  — 7
    horeca/      200 ml glass  — 12
    pet/         330 ml PET    — 6
    detox/       500 ml PET    — 4 + set
    sirupi/      ADDA 1 L      — 5
    ledeni-caj/  250 ml glass  — 5
  nature/     4 Unsplash landscape/fruit photos (see CREDITS.md) — atmosphere only
```

* Product photos that were already transparent PNGs were only trimmed and
  converted to WebP. JPEG packshots on white were cut out with an edge-connected
  flood fill (near-white, low-saturation pixels reachable from the border) and a
  soft alpha ramp, so the bottle, cap, label and the brand's own fruit styling are
  untouched and keep their proportions. Max height 1400 px.
* Intrinsic sizes are recorded in `src/data/imageSizes.ts` (used for CLS-free
  `next/image` rendering).
* Fruit blobs and line doodles (`src/components/ui/FruitArt.tsx`) are original SVGs.

## Content verification
Every product name, composition, volume, packaging and price in
`src/data/products.ts` was transcribed from the official pages. Deliberately **not**
reproduced: the Detox weight-loss programme claims and the health claims on the
Car prirode page. One copy error on the original site (Premium Naranča describes
the strawberry–banana juice) was replaced with a description derived from its
published composition. No social-media links exist on the current site, so none
are shown.
