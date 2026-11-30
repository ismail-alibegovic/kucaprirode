"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ComponentType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MEDIA, STORY } from "@/motion/config";
import { Button } from "./Button";
import { AnanasArt, AronijaArt, JagodaArt } from "./FruitArt";

/* Verified copy — kucaprirode.ba/horeca (Premium 200 ml glass). */
type Flavour = {
  key: string;
  name: string;
  img: string;
  href: string;
  bg: string;
  desc: string;
  specs: readonly string[];
  Art: ComponentType<{ className?: string }>;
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

/** Closing composition: the four HoReCa Premium glass bottles, all the same size. */
const SET = [
  { key: "aronija", name: "Aronija", href: "/proizvodi/horeca/aronija-borovnica-ribizla" },
  { key: "ananas", name: "Ananas", href: "/proizvodi/horeca/ananas" },
  { key: "jagoda", name: "Jagoda", href: "/proizvodi/horeca/jagoda" },
  { key: "visnja", name: "Višnja", href: "/proizvodi/horeca/visnja" },
] as const;

const HORECA_COPY = "Cijeđeni sokovi u elegantnim staklenim flašicama od 200 ml, za hotele, restorane i kafiće.";
const BOTTLE_RATIO = "420 / 1040";

function SpecList({ items }: { items: readonly string[] }) {
  return (
    <ul className="kp-specs">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

/** Copy block of one flavour — identical structure in every scene, so the hierarchy never changes. */
function SceneCopy({ f, link = true }: { f: Flavour; link?: boolean }) {
  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between gap-4 lg:block">
        <h2 className="kp-stage-name">{f.name}</h2>
        <p className="kp-ml lg:hidden">200 ml</p>
      </div>
      <p className="kp-body mt-4 max-w-[34ch] lg:mt-6">{f.desc}</p>
      <div className="mt-5 lg:mt-8 lg:flex lg:items-start lg:gap-8">
        <p className="kp-ml hidden shrink-0 pt-2 lg:block">200 ml</p>
        <div className="lg:w-[270px]">
          <SpecList items={f.specs} />
        </div>
      </div>
      {link && (
        <Link href={f.href} className="mt-6 hidden w-fit border-b border-ink pb-0.5 font-semibold transition-colors hover:text-brand lg:inline-block">
          Pogledaj proizvod
        </Link>
      )}
    </div>
  );
}

/**
 * Flavour story. ONE scrubbed GSAP timeline (units in `STORY`):
 *   scene 1 (Aronija) → hand-over → scene 2 (Jagoda) → hand-over → scene 3 (Ananas)
 *   → hand-over → closing composition of four bottles with the HoReCa Premium copy.
 * A single glass bottle travels between scenes; at each hand-over the copy fades,
 * the bottle glides across, is refilled with the next flavour (mask wipe on the very
 * same silhouette) and the next copy appears. Wide screens alternate sides, narrow
 * screens keep the bottle centred. The first scene is fully visible at 0 %.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, wide: MEDIA.wide }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;
        const q = gsap.utils.selector(root);
        const groups = q("[data-group]");
        const arts = q("[data-art]");
        const bottles = q("[data-bottle]");
        const tilt = q("[data-tilt]")[0];
        const slot = q("[data-slot]")[0];
        const finalCopy = q("[data-final]")[0];
        const tiles = q("[data-tile]");
        const [s1, s2, s3] = STORY.swaps;
        const L = STORY.swapLength;
        const rest = STORY.tilt;
        const dx = STORY.dx;

        // 0 % state — scene 1 complete and visible, everything else parked.
        gsap.set(groups, { autoAlpha: 0, y: 24 });
        gsap.set(groups[0], { autoAlpha: 1, y: 0 });
        gsap.set(finalCopy, { autoAlpha: 0, y: 24 });
        gsap.set(arts, { autoAlpha: 0, scale: 0.94 });
        gsap.set(arts[0], { autoAlpha: 1, scale: 1 });
        gsap.set(bottles.slice(1), { "--fill": "-3%" });
        gsap.set(bottles[0], { opacity: 1 });
        gsap.set(tilt, { rotation: rest[0] });
        gsap.set(slot, { "--dx": wide ? `${dx}%` : "0%", autoAlpha: 1 });
        gsap.set(tiles, { autoAlpha: 0, y: 36 });
        gsap.set(root.current, { backgroundColor: STORY.bg[0] });
        root.current!.dataset.ready = "1";

        const tl = gsap.timeline({
          defaults: { ease: EASE.out },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        /** Hand-over from flavour i to flavour i+1 beginning at unit s. */
        const handOver = (i: number, s: number, side: 1 | -1) => {
          const n = i + 1;
          tl.to(groups[i], { autoAlpha: 0, y: -24, duration: 0.22 }, s);
          tl.to(arts[i], { autoAlpha: 0, scale: 0.94, duration: 0.3 }, s);
          tl.to(root.current, { backgroundColor: STORY.bg[n], duration: L - 0.1, ease: "none" }, s);
          if (wide) tl.to(slot, { "--dx": `${side * dx}%`, duration: 0.8, ease: EASE.inOut }, s + 0.05);
          tl.to(tilt, { rotation: rest[n], duration: 0.8, ease: EASE.inOut }, s + 0.05);
          tl.to(bottles[n], { "--fill": "100%", duration: 0.4, ease: EASE.inOut }, s + 0.3);
          tl.set(bottles[i], { opacity: 0 }, s + 0.7);
          tl.to(arts[n], { autoAlpha: 1, scale: 1, duration: 0.35 }, s + 0.55);
          tl.to(groups[n], { autoAlpha: 1, y: 0, duration: 0.35 }, s + 0.6);
        };
        handOver(0, s1, -1);
        handOver(1, s2, 1);

        // Scene 3 → closing composition of four bottles.
        tl.to(groups[2], { autoAlpha: 0, y: -24, duration: 0.22 }, s3);
        tl.to(arts[2], { autoAlpha: 0, scale: 0.94, duration: 0.3 }, s3);
        tl.to(root.current, { backgroundColor: STORY.bg[3], duration: L - 0.1, ease: "none" }, s3);
        tl.to(slot, { autoAlpha: 0, duration: 0.3 }, s3 + 0.05);
        tl.to(tiles, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08 }, s3 + 0.35);
        tl.to(finalCopy, { autoAlpha: 1, y: 0, duration: 0.35 }, s3 + 0.65);

        // Pad to the full length so the scrub maps 1:1 to the section.
        tl.to({}, { duration: Math.max(0, STORY.units - tl.duration()) });
      });
    },
    { scope: root },
  );

  const first = FLAVOURS[0];

  return (
    <section
      ref={root}
      id="okusi"
      aria-label="Okusi Premium 200 ml"
      className="relative z-10 [--u:50svh] lg:[--u:68svh] motion-reduce:!h-auto"
      style={{ backgroundColor: first.bg, height: `calc(100svh + ${STORY.units} * var(--u))` }}
    >
      {/* ——— animated stage ——— */}
      <div className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:hidden">
        <div className="kp-stage-container relative h-full [--info-h:236px] [--name-h:76px] lg:[--info-h:0px] lg:[--name-h:0px]">
          {/* the one travelling bottle (+ its fruit drawing) */}
          <div
            data-slot
            className="pointer-events-none absolute bottom-[calc(var(--info-h)+8px)] top-[calc(var(--name-h)+28px)] z-10 flex w-0 items-center justify-center [--dx:22%] left-[calc(50%+var(--dx))] max-lg:[--dx:0%] lg:inset-y-[96px]"
          >
            <div className="relative h-full max-h-[min(400px,52svh)] min-h-[200px] md:max-h-[460px] lg:max-h-[680px]" style={{ aspectRatio: BOTTLE_RATIO }}>
              {FLAVOURS.map(({ key, Art }, i) => (
                <div
                  key={key}
                  data-art
                  className="absolute left-1/2 top-1/2 w-[290%] -translate-x-1/2 -translate-y-1/2"
                  style={i ? { opacity: 0, visibility: "hidden" } : undefined}
                >
                  <Art className="w-full" />
                </div>
              ))}
              <div data-tilt className="kp-bottle-shadow relative h-full will-change-transform" style={{ transform: `rotate(${STORY.tilt[0]}deg)` }}>
                {FLAVOURS.map((f, i) => (
                  <Image
                    key={f.key}
                    data-bottle
                    src={f.img}
                    alt={`Kuća prirode Premium 200 ml — ${f.name}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1023px) 220px, 320px"
                    className={`object-contain ${i ? "kp-refill" : ""}`}
                    style={i ? ({ "--fill": "-3%" } as React.CSSProperties) : undefined}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* copy of each flavour: left / right / left on wide screens */}
          {FLAVOURS.map((f, i) => (
            <div
              key={f.key}
              data-group
              className={`absolute inset-x-5 bottom-6 top-7 z-20 flex flex-col justify-between md:inset-x-10 lg:inset-y-[96px] lg:flex-row lg:items-center ${i ? "invisible" : ""}`}
            >
              <div className={`contents lg:block lg:w-[min(46%,520px)] ${i === 1 ? "lg:ml-auto" : ""}`}>
                <SceneCopyStacked f={f} />
              </div>
            </div>
          ))}

          {/* closing composition: copy + four equal glass bottles */}
          <div
            data-final
            className="invisible absolute inset-x-5 bottom-6 top-7 z-20 flex flex-col justify-between md:inset-x-10 lg:inset-y-[96px] lg:flex-row lg:items-center lg:justify-start"
          >
            <FinalCopy />
          </div>
          <div className="pointer-events-none absolute bottom-[calc(var(--info-h)+8px)] top-[calc(var(--name-h)+28px)] z-20 flex items-end justify-center inset-x-5 md:inset-x-10 lg:inset-y-[96px] lg:left-auto lg:right-10 lg:w-[56%] lg:justify-end">
            <ul className="flex h-full max-h-[min(420px,56svh)] w-full items-end justify-center md:max-h-[480px] lg:max-h-[500px]">
              {SET.map((b) => (
                <li key={b.key} data-tile className="pointer-events-auto invisible h-full min-w-0 flex-1">
                  <Link href={b.href} className="group flex h-full flex-col items-center">
                    <span className="kp-bottle-shadow relative block min-h-0 w-full flex-1">
                      <Image src={`/kp/glass-${b.key}.webp`} alt={`Kuća prirode Premium 200 ml — ${b.name}`} fill sizes="(max-width: 1023px) 25vw, 220px" className="object-contain object-bottom transition-transform duration-500 group-hover:-translate-y-1.5" />
                    </span>
                    <span className="mt-2 text-[13px] font-semibold leading-none md:text-[15px]">{b.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ——— reduced motion: fully readable static compositions ——— */}
      <div className="hidden motion-reduce:block">
        {FLAVOURS.map((f, i) => (
          <article key={f.key} className="py-16 md:py-24" style={{ backgroundColor: f.bg }}>
            <div className="kp-container grid items-center gap-10 lg:grid-cols-2">
              <div className={i === 1 ? "lg:order-2" : ""}>
                <SceneCopy f={f} />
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
            <FinalCopy />
            <ul className="flex items-end justify-center gap-1">
              {SET.map((b) => (
                <li key={b.key} className="w-1/4 max-w-[190px]">
                  <Link href={b.href} className="flex flex-col items-center">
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

/**
 * Narrow screens: name row on top, the bottle in the free middle band (it is
 * positioned by the slot) and description + composition pinned to the bottom.
 * Wide screens: one block, vertically centred beside the bottle.
 */
function SceneCopyStacked({ f }: { f: Flavour }) {
  return (
    <>
      <div className="lg:hidden">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="kp-stage-name">{f.name}</h2>
          <p className="kp-ml">200 ml</p>
        </div>
      </div>
      <div className="lg:hidden">
        <p className="kp-body max-w-[46ch]">{f.desc}</p>
        <div className="mt-3">
          <SpecList items={f.specs} />
        </div>
      </div>
      <div className="hidden lg:block">
        <SceneCopy f={f} />
      </div>
    </>
  );
}

function FinalCopy() {
  return (
    <>
      <div className="lg:hidden">
        <h2 className="kp-section-title kp-section-title--mixed">HoReCa Premium</h2>
      </div>
      <div className="lg:hidden">
        <p className="kp-body max-w-[46ch]">{HORECA_COPY}</p>
        <div className="mt-4">
          <Button href="/proizvodi/horeca" className="w-full md:w-auto">
            Pogledaj liniju
          </Button>
        </div>
      </div>
      <div className="hidden w-[min(40%,480px)] lg:block">
        <h2 className="kp-section-title kp-section-title--stage">
          HoReCa
          <br />
          Premium
        </h2>
        <p className="kp-body mt-6 max-w-[34ch]">{HORECA_COPY}</p>
        <div className="mt-8">
          <Button href="/proizvodi/horeca">Pogledaj liniju</Button>
        </div>
      </div>
    </>
  );
}
