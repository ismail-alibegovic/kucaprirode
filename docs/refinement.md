# Visual refinement pass

## Homepage
* **Hero** – headline, one-sentence description and button are server-rendered and visible from the first
  paint. Composition: copy left, the three Premium 200 ml glass bottles (Aronija, Ananas, Jagoda) right as
  separate cut-outs (`public/kp/glass-*.webp`), same lilac as the first story scene. Only the bottles rise
  briefly on load (they never start invisible). The old studio photo is no longer used on the homepage.
* **Story (`#okusi`)** – one scrubbed timeline, 5.2 units (`src/motion/config.ts`; 68 svh/unit wide, 50 svh/unit
  narrow). Scene 1 is fully visible at 0 %, so the nav link lands on a meaningful start.
  Aronija → Jagoda → Ananas → closing composition of four equal bottles (Aronija, Ananas, Jagoda, Višnja)
  with the “HoReCa Premium” copy and a “Pogledaj liniju” button. One bottle travels between scenes (alternating
  sides on ≥1024 px, centred on narrow screens), leans ≤ 4°, and is refilled with the next flavour on the same
  silhouette – no duplicate bottles. The old giant “KUĆA” letter columns were removed.
* **Reduced motion** – the animated stage is not rendered; static stacked compositions with all copy are.
* **Cleanup** – every trigger is created inside `useGSAP` scopes (auto-reverted on unmount); `SmoothScroll`
  resets scroll / honours `#hash` only on real route changes.

## Assets
Glass cut-outs were re-processed: 1 px alpha erosion + soft edge (removes the grey halo of the original
composite), and the small grey berry-shadow artefact on the Aronija base was painted out. Fruit drawings share
one highlight style. Low-resolution crops (fruit pile, giant tilted bottles) were removed instead of upscaled.

## Pages
Catalogue cards (`LineCard`), line pages and product pages use one light surface system (`src/lib/lineTheme.ts`):
dark lines (Car prirode, HoReCa Premium) keep their colour only as an accent. Product pages show volume /
packaging / transport as fact tiles, composition as a list, price separately.
“Gdje kupiti” separates consumers from hotels / restaurants / cafés / distributors and lists only what the
official site states (no individual stores or partners).

## Contact form – needs configuration
`POST /api/kontakt` delivers through the Resend e-mail API. Set on the host (e.g. Vercel project env):

| Variable | Meaning |
|---|---|
| `RESEND_API_KEY` | API key (required) |
| `CONTACT_FROM_EMAIL` | verified sender, e.g. `Kuća prirode <web@kucaprirode.ba>` (required) |
| `CONTACT_TO_EMAIL` | recipient, defaults to `info@kucaprirode.ba` |

Without them the API answers 503 and the form shows an error with the direct e-mail / phone – success is only
displayed after the server confirmed delivery.
