"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ComponentType, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA, STORY } from "@/motion/config";
import { Button } from "./Button";
import { AnanasArt, AronijaArt, JagodaArt, type ArtPart } from "./FruitArt";
import { useLang } from "@/i18n/useLang";
import type { picker, routes } from "@/i18n/lang";

/* Verified copy — kucaprirode.ba/horeca (Premium 200 ml glass). */
type Flavour = {
  key: string;
  name: string;
  img: string;
  href: string;
  bg: string;
  desc: string;
  specs: readonly string[];
  Art: ComponentType<{ className?: string; part?: ArtPart }>;
};

const FLAVOURS: readonly Flavour[] = [
  {
    key: "aronija",
    name: "Aronija",
    img: "/kp/glass-aronija.webp",
    href: "/proizvodi/horeca/aronija-borovnica-ribizla",
    bg: STORY.bg[0],
    desc: "Svježe bobice aronije, borovnice i crne ribizle, cijeđene uz sok grožđa i jabuke.",
    specs: ["aronija, borovnica, crna ribizla 52 %", "jabuka i grožđe 48 %", "pasterizovan, nefiltriran"],
    Art: AronijaArt,
  },
  {
    key: "jagoda",
    name: "Jagoda",
    img: "/kp/glass-jagoda.webp",
    href: "/proizvodi/horeca/jagoda",
    bg: STORY.bg[1],
    desc: "Mljevene svježe jagode uz cijeđeni sok grožđa i jabuke — žitko, slatko i kiselkasto.",
    specs: ["mljevena jagoda 55 %", "cijeđeni sok grožđa i jabuke 45 %", "pasterizovan, nefiltriran"],
    Art: JagodaArt,
  },
  {
    key: "ananas",
    name: "Ananas",
    img: "/kp/glass-ananas.webp",
    href: "/proizvodi/horeca/ananas",
    bg: STORY.bg[2],
    desc: "Kaša i sok ananasa, bez dodatka šećera, zaslađivača i konzervansa.",
    specs: ["ananas 100 %", "kaša i sok iz koncentrata", "pasterizovan, nefiltriran"],
    Art: AnanasArt,
  },
];

/** Closing composition: the four HoReCa Premium glass bottles. The travelling bottle lands in `LAND`. */
const SET = [
  { key: "aronija", name: "Aronija", href: "/proizvodi/horeca/aronija-borovnica-ribizla" },
  { key: "ananas", name: "Ananas", href: "/proizvodi/horeca/ananas" },
  { key: "jagoda", name: "Jagoda", href: "/proizvodi/horeca/jagoda" },
  { key: "visnja", name: "Višnja", href: "/proizvodi/horeca/visnja" },
] as const;
const LAND = SET.findIndex((b) => b.key === FLAVOURS[FLAVOURS.length - 1].key);

const HORECA_COPY = "Cijeđeni sokovi u elegantnim staklenim flašicama od 200 ml, za hotele, restorane i kafiće.";
const HORECA_COPY_EN = "Pressed juices in elegant 200 ml glass bottles, for hotels, restaurants and cafés.";

/** English copy for the same three scenes and the closing set. */
const FLAVOURS_EN: Record<string, Pick<Flavour, "name" | "desc" | "specs">> = {
  aronija: {
    name: "Aronia",
    desc: "Fresh aronia berries, blueberries and blackcurrants, pressed with grape and apple juice.",
    specs: ["aronia, blueberry, blackcurrant 52%", "apple and grape 48%", "pasteurised, unfiltered"],
  },
  jagoda: {
    name: "Strawberry",
    desc: "Milled fresh strawberries with pressed grape and apple juice: thick, sweet and a little tart.",
    specs: ["milled strawberry 55%", "pressed grape and apple juice 45%", "pasteurised, unfiltered"],
  },
  ananas: {
    name: "Pineapple",
    desc: "Pineapple purée and juice, with no added sugar, sweeteners or preservatives.",
    specs: ["pineapple 100%", "purée and juice from concentrate", "pasteurised, unfiltered"],
  },
};
const SET_EN: Record<string, string> = { aronija: "Aronia", ananas: "Pineapple", jagoda: "Strawberry", visnja: "Sour cherry" };

/** Long names (English) are set smaller so the giant name still fits the stage. */
const fit = (name: string) => ({ "--fit": Math.min(1, 7 / name.length) }) as CSSProperties;
const BOTTLE_RATIO = "420 / 1040";

/** Unit timings derived from STORY — shared by the timeline and the section height. */
const SCENES = FLAVOURS.length;
const swapStart = (k: number) => STORY.hold + k * (STORY.hold + STORY.transition);
const TOTAL_UNITS = swapStart(SCENES - 1) + STORY.transition + STORY.finalHold;

function SpecList({ items }: { items: readonly string[] }) {
  return (
    <ul className="kp-specs">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

/**
 * Premium showcase — one connected, scroll-controlled scene.
 *
 * Layers (back → front): background wipes · fruit colour shape · fruit line
 * drawing · giant name · THE bottle · copy. The bottle stays in the centre for
 * the whole section; per transition it swings through upright and its photo is
 * exchanged at one single instant (no cross-fade → never two labels at once).
 * That instant is shared by every layer: the next background opens from behind
 * the bottle, the next fruit grows out of it and the next name rises behind it.
 * The closing composition receives the travelling bottle into the four-bottle set.
 *
 * Material limit: only one frontal photo per flavour exists, so there is no
 * back label. The hand-over imitates the reference's turn instead: the next
 * photo sweeps across the (identical) glass with a soft edge and a highlight
 * band, like a label turning past the camera.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const { lang, t, r } = useLang();
  const en = lang === "en";
  const local = (href: string) => r.products + href.slice("/proizvodi".length);
  const FL = en ? FLAVOURS.map((f) => ({ ...f, ...FLAVOURS_EN[f.key] })) : FLAVOURS;
  const ST = SET.map((b) => ({ ...b, name: en ? SET_EN[b.key] : b.name }));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, wide: MEDIA.wide }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;
        const q = gsap.utils.selector(root);
        const one = (sel: string) => q(sel)[0] as HTMLElement;

        const wipes = q("[data-wipe]");
        const blobs = q("[data-blob-layer]");
        const lines = q("[data-line-layer]");
        const names = q("[data-name]");
        const copies = q("[data-copy]");
        const photos = q("[data-photo]");
        const slot = one("[data-slot]");
        const mover = one("[data-mover]");
        const shade = one("[data-shade]");
        const land = one("[data-land]");
        const tiles = q("[data-tile]");
        const finalCopy = one("[data-final]");
        const chars = (i: number) => names[i].querySelectorAll("[data-c]");
        const strokes = (i: number) => lines[i].querySelectorAll("[data-draw]");
        // Not every drawing has dots — skip empty lists (GSAP warns on missing targets).
        const dots = (i: number) => lines[i].querySelectorAll("[data-dot]");
        const hasDots = (i: number) => dots(i).length > 0;
        const tilt = wide ? STORY.tilt.wide : STORY.tilt.narrow;
        const T = STORY.transition;
        const at = STORY.swapAt * T;
        const cy = wide ? STORY.cy.wide : STORY.cy.narrow;
        const circle = (r: number) => `circle(${r}% at 50% ${cy}%)`;
        const setList = one("[data-set]");

        /* ——— 0 % state: scene 1 complete, everything else parked ——— */
        gsap.set(wipes, { clipPath: circle(0) });
        gsap.set(setList, { visibility: "hidden" });
        gsap.set(photos, { autoAlpha: 0 });
        gsap.set(photos[0], { autoAlpha: 1 });
        gsap.set(shade, { autoAlpha: 0 });
        gsap.set(mover, { rotation: tilt[0], yPercent: 0, xPercent: 0, x: 0, y: 0, scale: 1 });
        FLAVOURS.forEach((_, i) => {
          gsap.set(strokes(i), { strokeDasharray: 1, strokeDashoffset: i ? 1 : 0 });
          if (hasDots(i)) gsap.set(dots(i), { autoAlpha: i ? 0 : 1 });
          gsap.set(lines[i], { autoAlpha: i ? 0 : 1 });
          if (!i) return;
          gsap.set(chars(i), { yPercent: 112 });
          gsap.set(names[i], { visibility: "visible" });
          gsap.set(blobs[i], { autoAlpha: 0, scale: 0.18, rotation: 24 });
          gsap.set(copies[i], { autoAlpha: 0, y: 18 });
        });
        gsap.set(tiles, { autoAlpha: 0, yPercent: 16 });
        gsap.set(finalCopy, { autoAlpha: 0, y: 18 });
        root.current!.dataset.ready = "1";

        /* ——— entrance of scene 1 while the section scrolls in (own wrapper layers) ——— */
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 75%", end: "top top", scrub: true },
          })
          .from(names[0].querySelectorAll("[data-ce]"), { yPercent: 112, stagger: 0.04, duration: 0.6 }, 0)
          .from(one("[data-ent-bottle]"), { yPercent: 14, rotation: 10, duration: 1 }, 0)
          .from(q("[data-ent-art]")[0], { scale: 0.55, rotation: -18, duration: 1 }, 0);

        /* ——— master timeline ——— */
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        /** Slow drift during a hold, so a held scene is alive but stays readable. */
        const drift = (i: number, from: number, len: number) => {
          tl.fromTo(blobs[i], { y: 0 }, { y: -18, rotation: "+=4", duration: len, ease: "none" }, from);
          tl.fromTo(lines[i], { y: 0 }, { y: -26, duration: len, ease: "none" }, from);
        };
        drift(0, 0, STORY.hold);

        for (let i = 0; i < SCENES - 1; i++) {
          const n = i + 1;
          const s = swapStart(i);
          const swap = s + at;
          // outgoing — everything clears in the first half
          tl.to(chars(i), { yPercent: -112, stagger: STORY.out.nameStagger, duration: STORY.out.name, ease: "power2.in" }, s);
          tl.to(copies[i], { autoAlpha: 0, y: -14, duration: STORY.out.copy, ease: "power1.in" }, s);
          tl.to(strokes(i), { strokeDashoffset: 1, duration: STORY.out.lines, ease: "power1.in" }, s);
          if (hasDots(i)) tl.to(dots(i), { autoAlpha: 0, duration: 0.1 }, s);
          tl.set(lines[i], { autoAlpha: 0 }, s + STORY.out.lines);
          tl.to(blobs[i], { scale: 0.18, rotation: "-=26", autoAlpha: 0, duration: at, ease: "power2.in" }, s);
          // bottle swing: lean → upright (fastest at the swap) → opposite lean
          tl.to(mover, { rotation: 0, yPercent: STORY.swing.lift, scale: STORY.swing.scale, duration: at, ease: "power2.in" }, s);
          tl.to(mover, { rotation: tilt[n], yPercent: 0, scale: 1, duration: T - at, ease: "power2.out" }, swap);
          // label turn: the next photo sweeps across the glass with a soft edge and a moving
          // highlight, like the label turning past the camera (same glass in every photo)
          const dir = n % 2 ? "90deg" : "270deg";
          const t0 = swap - STORY.turn / 2;
          tl.set(photos[n], { autoAlpha: 1, "--a": dir, "--w": "-30%" }, t0);
          tl.to(photos[n], { "--w": "130%", duration: STORY.turn, ease: "power1.inOut" }, t0);
          tl.set(shade, { "--a": dir, "--w": "-30%" }, t0);
          tl.to(shade, { "--w": "130%", duration: STORY.turn, ease: "power1.inOut" }, t0);
          tl.to(shade, { autoAlpha: 1, duration: STORY.turn * 0.25, ease: "none" }, t0);
          tl.to(shade, { autoAlpha: 0, duration: STORY.turn * 0.25, ease: "none" }, t0 + STORY.turn * 0.75);
          tl.set(photos[i], { autoAlpha: 0 }, t0 + STORY.turn);
          // from the swap instant, background, fruit and name belong to the next flavour
          tl.to(wipes[i], { clipPath: circle(150), duration: T - at, ease: "power2.out" }, swap);
          tl.to(blobs[n], { autoAlpha: 1, scale: 1, rotation: 0, duration: T - at, ease: "back.out(1.25)" }, swap);
          tl.to(chars(n), { yPercent: 0, stagger: STORY.in.nameStagger, duration: STORY.in.name, ease: "power2.out" }, swap + 0.02);
          tl.set(lines[n], { autoAlpha: 1 }, swap + 0.1);
          tl.to(strokes(n), { strokeDashoffset: 0, duration: STORY.in.lines, stagger: 0.008, ease: "power1.out" }, swap + 0.1);
          if (hasDots(n)) tl.to(dots(n), { autoAlpha: 1, duration: 0.1 }, swap + 0.26);
          tl.to(copies[n], { autoAlpha: 1, y: 0, duration: STORY.in.copy }, swap + 0.12);
          drift(n, s + T, STORY.hold);
        }

        /* ——— last flavour → closing composition: the bottle lands in the set ——— */
        const last = SCENES - 1;
        const s = swapStart(last);
        const rel = () => {
          const a = slot.getBoundingClientRect();
          const b = land.getBoundingClientRect();
          return { dx: b.left + b.width / 2 - (a.left + a.width / 2), dy: b.top + b.height / 2 - (a.top + a.height / 2), k: b.height / a.height };
        };
        tl.to(chars(last), { yPercent: -112, stagger: STORY.out.nameStagger, duration: STORY.out.name, ease: "power2.in" }, s);
        tl.to(copies[last], { autoAlpha: 0, y: -14, duration: STORY.out.copy, ease: "power1.in" }, s);
        tl.to(strokes(last), { strokeDashoffset: 1, duration: STORY.out.lines, ease: "power1.in" }, s);
        if (hasDots(last)) tl.to(dots(last), { autoAlpha: 0, duration: 0.1 }, s);
        tl.set(lines[last], { autoAlpha: 0 }, s + STORY.out.lines);
        tl.to(blobs[last], { scale: 0.18, autoAlpha: 0, duration: at, ease: "power2.in" }, s);
        tl.to(wipes[last], { clipPath: circle(150), duration: T - at, ease: "power2.out" }, s + at);
        tl.to(mover, { rotation: 0, x: () => rel().dx, y: () => rel().dy, scale: () => rel().k, duration: T, ease: "power2.inOut" }, s);
        tl.set(setList, { visibility: "visible" }, s + at);
        tl.to(tiles, { autoAlpha: 1, yPercent: 0, duration: 0.4, stagger: 0.06 }, s + at);
        tl.to(finalCopy, { autoAlpha: 1, y: 0, duration: 0.3 }, s + at + 0.08);

        // Pad to the full length so the scrub maps 1:1 to the section height.
        tl.to({}, { duration: Math.max(0, TOTAL_UNITS - tl.duration()) });
      });
    },
    { scope: root },
  );

  const sectionStyle = {
    backgroundColor: FLAVOURS[0].bg,
    height: `calc(100svh + ${TOTAL_UNITS} * var(--u))`,
    "--u-wide": `${STORY.vhPerUnit.wide}svh`,
    "--u-narrow": `${STORY.vhPerUnit.narrow}svh`,
    "--cy-wide": `${STORY.cy.wide}%`,
    "--cy-narrow": `${STORY.cy.narrow}%`,
  } as CSSProperties;

  return (
    <section ref={root} id="okusi" aria-label={t("Okusi Premium 200 ml", "Premium 200 ml flavours")} className="kp-story relative z-10 motion-reduce:!h-auto" style={sectionStyle}>
      {/* ——— animated stage ——— */}
      <div className="kp-stage sticky top-0 overflow-hidden motion-reduce:hidden">
        {/* background: one wipe per hand-over, opening from behind the bottle */}
        {[...FL.slice(1).map((f) => f.bg), STORY.bg[3]].map((bg, i) => (
          <div key={i} data-wipe aria-hidden className="absolute inset-0" style={{ backgroundColor: bg, clipPath: "circle(0% at 50% 50%)" }} />
        ))}

        {/* fruit colour shapes — large, centred on the bottle */}
        {FL.map(({ key, Art }, i) => (
          <div key={key} aria-hidden className="kp-art">
            <div data-ent-art={i === 0 ? "" : undefined} className="h-full w-full">
              <div data-blob-layer className="h-full w-full" style={i ? { opacity: 0, visibility: "hidden" } : undefined}>
                <Art part="blob" className="h-full w-full" />
              </div>
            </div>
          </div>
        ))}

        {/* giant names — behind the bottle, crossing its neck */}
        {FL.map((f, i) => (
          <h2
            key={f.key}
            data-name
            className={`kp-giant-name ${i % 2 ? "kp-giant-name--b" : "kp-giant-name--a"}`}
            aria-hidden={i ? true : undefined}
            style={{ ...fit(f.name), ...(i ? { visibility: "hidden" } : {}) }}
          >
            <span className="sr-only">{f.name}</span>
            <span aria-hidden className="inline-flex">
              {f.name.split("").map((c, k) => (
                <span key={k} className="kp-char-mask">
                  <span data-ce className="inline-block">
                    <span data-c className="inline-block">
                      {c}
                    </span>
                  </span>
                </span>
              ))}
            </span>
          </h2>
        ))}

        {/* fruit line drawings — between the colour shape and the name */}
        {FL.map(({ key, Art, name }) => (
          <div key={key} aria-hidden className="kp-art kp-art--line" style={fit(name)}>
            <div data-line-layer className="h-full w-full">
              <Art part="line" className="h-full w-full" />
            </div>
          </div>
        ))}

        {/* THE bottle — one element for the whole section */}
        <div data-slot className="kp-bottle-slot pointer-events-none" style={{ aspectRatio: BOTTLE_RATIO }}>
          <div data-ent-bottle className="h-full w-full">
            <div data-mover className="kp-bottle-shadow relative h-full w-full will-change-transform" style={{ transform: `rotate(${STORY.tilt.wide[0]}deg)` }}>
              {FL.map((f, i) => (
                <Image
                  key={f.key}
                  data-photo
                  src={f.img}
                  alt={`Kuća prirode Premium 200 ml — ${f.name}`}
                  fill
                  loading="eager"
                  sizes="(max-width: 1023px) 220px, 340px"
                  className="kp-turn object-contain"
                  style={i ? { opacity: 0, visibility: "hidden" } : undefined}
                />
              ))}
              <div data-shade aria-hidden className="kp-turn-shade absolute inset-0" style={{ opacity: 0, visibility: "hidden" }} />
            </div>
          </div>
        </div>

        {/* copy on the edges of the composition (sides alternate per flavour) */}
        {FL.map((f, i) => (
          <div key={f.key} data-copy className={`kp-copy ${i % 2 ? "kp-copy--b" : "kp-copy--a"}`} style={i ? { opacity: 0, visibility: "hidden" } : undefined}>
            <div className="kp-copy-desc">
              <p className="kp-body">{f.desc}</p>
              <Link href={local(f.href)} className="kp-press pointer-events-auto mt-5 hidden w-fit border-b border-ink pb-0.5 font-semibold transition-colors hover:text-brand lg:inline-block">
                {t("Pogledaj proizvod", "View product")}
              </Link>
            </div>
            <div className="kp-copy-specs">
              <p className="kp-ml">200 ml</p>
              <div className="mt-2 lg:mt-3">
                <SpecList items={f.specs} />
              </div>
            </div>
          </div>
        ))}

        {/* closing composition: copy + four bottles (the travelling one lands in its slot) */}
        <div data-final className="kp-final-copy" style={{ opacity: 0, visibility: "hidden" }}>
          <FinalCopy t={t} r={r} />
        </div>
        <ul data-set className="kp-set" style={{ visibility: "hidden" }}>
          {ST.map((b, i) => (
            <li key={b.key} className="h-full min-w-0 flex-1">
              <Link href={local(b.href)} className="kp-press group flex h-full flex-col items-center justify-end">
                <span data-land={i === LAND ? "" : undefined} className="relative block h-[calc(100%-28px)] max-w-full" style={{ aspectRatio: BOTTLE_RATIO }}>
                  {i !== LAND && (
                    <span data-tile className="kp-bottle-shadow absolute inset-0 block" style={{ opacity: 0, visibility: "hidden" }}>
                      <Image src={`/kp/glass-${b.key}.webp`} alt={`Kuća prirode Premium 200 ml — ${b.name}`} fill loading="eager" sizes="(max-width: 1023px) 25vw, 200px" className="object-contain transition-transform duration-500 group-hover:-translate-y-1.5" />
                    </span>
                  )}
                </span>
                <span data-tile className="mt-2 text-[13px] font-semibold leading-none md:text-[15px]" style={{ opacity: 0, visibility: "hidden" }}>
                  {b.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* ——— reduced motion: fully readable static compositions ——— */}
      <div className="hidden motion-reduce:block">
        {FL.map((f, i) => (
          <article key={f.key} className="py-16 md:py-24" style={{ backgroundColor: f.bg }}>
            <div className="kp-container grid items-center gap-10 lg:grid-cols-2">
              <div className={i === 1 ? "lg:order-2" : ""}>
                <h2 className="kp-stage-name" style={fit(f.name)}>{f.name}</h2>
                <p className="kp-body mt-5 max-w-[34ch]">{f.desc}</p>
                <p className="kp-ml mt-6">200 ml</p>
                <div className="mt-2 max-w-[300px]">
                  <SpecList items={f.specs} />
                </div>
                <Link href={local(f.href)} className="mt-6 inline-block border-b border-ink pb-0.5 font-semibold">
                  {t("Pogledaj proizvod", "View product")}
                </Link>
              </div>
              <div className="relative mx-auto h-[360px] md:h-[460px]" style={{ aspectRatio: BOTTLE_RATIO }}>
                <div className="absolute left-1/2 top-1/2 w-[290%] -translate-x-1/2 -translate-y-1/2">
                  <f.Art className="w-full" />
                </div>
                <div className="kp-bottle-shadow relative h-full">
                  <Image src={f.img} alt={`Kuća prirode Premium 200 ml — ${f.name}`} fill sizes="260px" className="object-contain" />
                </div>
              </div>
            </div>
          </article>
        ))}
        <article className="py-16 md:py-24" style={{ backgroundColor: STORY.bg[3] }}>
          <div className="kp-container grid items-center gap-10 lg:grid-cols-2">
            <FinalCopy t={t} r={r} />
            <ul className="flex items-end justify-center gap-1">
              {ST.map((b) => (
                <li key={b.key} className="w-1/4 max-w-[190px]">
                  <Link href={local(b.href)} className="flex flex-col items-center">
                    <span className="kp-bottle-shadow relative block w-full" style={{ aspectRatio: BOTTLE_RATIO }}>
                      <Image src={`/kp/glass-${b.key}.webp`} alt={`Kuća prirode Premium 200 ml — ${b.name}`} fill sizes="190px" className="object-contain" />
                    </span>
                    <span className="mt-2 text-sm font-semibold">{b.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

function FinalCopy({ t, r }: { t: ReturnType<typeof picker>; r: ReturnType<typeof routes> }) {
  return (
    <>
      <h2 className="kp-section-title kp-section-title--stage">
        HoReCa
        <br className="hidden lg:block" /> Premium
      </h2>
      <p className="kp-body mt-4 max-w-[34ch] lg:mt-6">{t(HORECA_COPY, HORECA_COPY_EN)}</p>
      <div className="mt-5 lg:mt-8">
        <Button href={r.line("horeca")}>{t("Pogledaj liniju", "View the line")}</Button>
      </div>
    </>
  );
}
