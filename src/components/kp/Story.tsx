"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA, P_VH, STAGE, STAGE_P_TOTAL } from "@/motion/config";
import { AnanasArt, AronijaArt, JagodaArt } from "./FruitArt";

/* Verified copy — kucaprirode.ba/horeca (Premium 200 ml glass). */
const FLAVOURS = [
  {
    key: "aronija",
    name: "Aronija",
    img: "/kp/glass-aronija.webp",
    bg: "#F1E3F5",
    desc: "Svježe bobice aronije, borovnice i crne ribizle, cijeđene uz sok grožđa i jabuke.",
    specs: ["aronija, borovnica, crna ribizla 52 %", "jabuka i grožđe 48 %", "pasterizovan, nefiltriran"],
    Art: AronijaArt,
  },
  {
    key: "jagoda",
    name: "Jagoda",
    img: "/kp/glass-jagoda.webp",
    bg: "#FFD9D4",
    desc: "Mljevene svježe jagode uz cijeđeni sok grožđa i jabuke — žitko, slatko i kiselkasto.",
    specs: ["mljevena jagoda 55 %", "cijeđeni sok grožđa i jabuke 45 %", "bez dodatka vode i šećera"],
    Art: JagodaArt,
  },
  {
    key: "ananas",
    name: "Ananas",
    img: "/kp/glass-ananas.webp",
    bg: "#FFF4C2",
    desc: "Kaša i sok ananasa, bez dodatka šećera, zaslađivača i konzervansa. Pasterizovan i nefiltriran.",
    specs: ["100 % ananas", "kaša i sok iz koncentrata", "bez dodatka šećera"],
    Art: AnanasArt,
  },
] as const;

const SET = ["aronija", "ananas", "jagoda", "visnja"] as const;
const WORD = ["K", "U", "Ć", "A"];
const CELLS = 9; // per column, centre cell (4) is the letter that forms the word
const MID = (CELLS - 1) / 2;

function Specs({ items, align = "left", className = "" }: { items: readonly string[]; align?: "left" | "right"; className?: string }) {
  return (
    <div className={`w-[220px] ${align === "right" ? "ml-auto" : ""} ${className}`}>
      <p className="kp-ml pb-4">200 ml</p>
      <ul className="kp-specs">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

function MobileSpecs({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`kp-specs max-w-[15ch] md:hidden ${className}`}>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

/**
 * Storytelling stage — reference `a-7` rebuilt on one scrubbed GSAP master
 * timeline (positions in reference progress p, 0–100). Glass Premium 200 ml
 * bottle stays anchored: tilts, refills to the next flavour at near-upright
 * moments, shifts right for flavour 3, leaves at p 43. Letter columns then
 * scroll into the word "KUĆA", the four bottles rise and the HoReCa copy lands.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, mobile: MEDIA.mobile }, (ctx) => {
        const { motion, mobile } = ctx.conditions as { motion: boolean; mobile: boolean };
        if (!motion) return;
        const q = gsap.utils.selector(root);
        const groups = q("[data-group]");
        const arts = q("[data-art]");
        const bottles = q("[data-bottle]");
        const tilt = q("[data-tilt]")[0];
        const shift = q("[data-bshift]")[0];
        const cols = q("[data-col]");
        const setRow = q("[data-set]")[0];
        const setCopy = q("[data-setcopy]")[0];
        const k = mobile ? 0.7 : 1;
        const G = STAGE.groupY;

        // p = 0 state
        groups.forEach((g, i) => gsap.set(g, i === 0 ? { y: G.enter, opacity: 1 } : { y: G.in, opacity: 0 }));
        arts.forEach((a, i) => gsap.set(a, { scale: STAGE.artScale, opacity: i === 0 ? 1 : 0 }));
        gsap.set(tilt, { rotation: STAGE.tilt[0][1] * k });
        bottles.forEach((b, i) => i && gsap.set(b, { "--fill": `${-STAGE.refillEdge}%` }));
        // columns start fully outside the viewport (above / below), sized in px so it holds at every width
        const off = (i: number, el: Element) => (i % 2 ? -1 : 1) * (window.innerHeight / 2 + (el as HTMLElement).offsetHeight / 2 + 40);
        gsap.set(cols, { y: off });
        gsap.set(setRow, { yPercent: 120 });
        gsap.set(setCopy, { y: 40, opacity: 0 });
        gsap.set(root.current, { backgroundColor: FLAVOURS[0].bg });
        root.current!.dataset.ready = "1";

        const tl = gsap.timeline({
          defaults: { ease: "power1.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 25%",
            end: () => `+=${(window.innerHeight * STAGE_P_TOTAL * P_VH) / 100}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        const at = (a: number, b: number) => ({ position: a, duration: b - a });

        // flavour groups + art
        STAGE.flavours.forEach((f, i) => {
          tl.addLabel(`flavour${i + 1}`, f.in[0]);
          if (i === 0) {
            const e = at(f.in[0], f.in[1]);
            tl.to(groups[0], { y: 0, duration: e.duration }, e.position);
            tl.to(arts[0], { scale: 1, duration: e.duration }, e.position);
          } else {
            const e = at(f.in[0], f.in[1]);
            tl.to(groups[i], { y: 0, opacity: 1, duration: e.duration }, e.position);
            const a = at(f.art[0], f.art[1]);
            tl.to(arts[i], { scale: 1, opacity: 1, duration: a.duration }, a.position);
          }
          const o = at(f.out[0], f.out[1]);
          tl.to(groups[i], { y: G.out, opacity: 0, duration: o.duration }, o.position);
          tl.to(arts[i], { scale: STAGE.artScale, opacity: 0, duration: o.duration }, o.position);
        });

        // background colour sequence
        STAGE.bg.forEach(({ at: [a, b], to }) => {
          const color = typeof to === "number" ? FLAVOURS[to].bg : to;
          tl.to(root.current, { backgroundColor: color, duration: b - a, ease: "none" }, a);
        });

        // bottle: tilt keyframes, refills, shift, exit
        STAGE.tilt.slice(1).forEach(([p, deg], i) => {
          const prev = STAGE.tilt[i][0];
          tl.to(tilt, { rotation: deg * k, duration: p - prev, ease: "power1.inOut" }, prev);
        });
        STAGE.refills.forEach(([a, b], i) => {
          tl.addLabel(`refill${i + 1}`, a);
          tl.to(bottles[i + 1], { "--fill": "100%", duration: b - a, ease: "power1.inOut" }, a);
          tl.set(bottles[i], { opacity: 0 }, b);
        });
        const s = STAGE.bottleShift;
        tl.to(shift, { xPercent: mobile ? s.xPercentMobile : s.xPercent, duration: s.at[1] - s.at[0] }, s.at[0]);
        tl.to(shift, { opacity: 0, duration: STAGE.bottleOut[1] - STAGE.bottleOut[0] }, STAGE.bottleOut[0]);

        // letter columns run in opposite directions and settle into the word
        const L = STAGE.letters;
        tl.addLabel("letters", L.in[0]);
        cols.forEach((c) => tl.to(c, { y: 0, duration: L.in[1] - L.in[0], ease: "power1.in" }, L.in[0]));
        cols.forEach((c, i) =>
          tl.to(c, { y: () => ((i % 2 ? 1 : -1) * (c as HTMLElement).offsetHeight * 1.5) / CELLS, duration: L.end[1] - L.end[0], ease: "power1.out" }, L.end[0]),
        );

        // set: bottles rise, then the HoReCa copy lands
        tl.addLabel("set", STAGE.set.rise[0]);
        tl.to(setRow, { yPercent: 0, duration: STAGE.set.rise[1] - STAGE.set.rise[0] }, STAGE.set.rise[0]);
        tl.to(setCopy, { y: 0, opacity: 1, duration: STAGE.set.copy[1] - STAGE.set.copy[0] }, STAGE.set.copy[0]);
        tl.to({}, { duration: Math.max(0, STAGE_P_TOTAL - tl.duration()) });
      });
    },
    { scope: root },
  );

  const [f1, f2, f3] = FLAVOURS;

  return (
    <section
      ref={root}
      id="okusi"
      aria-label="Okusi Premium 200 ml"
      className="relative z-10 motion-reduce:!h-auto"
      style={{ backgroundColor: f1.bg, height: `calc(${STAGE_P_TOTAL * P_VH + 100}svh)` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:hidden">
        {/* ——— letter columns (behind everything) ——— */}
        <div aria-hidden data-prehide className="kp-stage-container kp-letters-wrap pointer-events-none absolute inset-0 mx-auto grid grid-cols-4">
          {WORD.map((letter, ci) => (
            <div key={ci} className="relative">
              <div data-col className="kp-letters absolute left-0 right-0 top-1/2 will-change-transform" style={{ marginTop: `calc(var(--cell) * -${CELLS / 2})` }}>
                {Array.from({ length: CELLS }).map((_, i) => {
                  const isLetter = i === MID || (i + ci) % 2 === 1;
                  const b = SET[(i + ci) % SET.length];
                  return (
                    <div key={i} className="flex h-[var(--cell)] items-center justify-center">
                      {isLetter ? (
                        <span className="kp-letter">{letter}</span>
                      ) : (
                        <span className="relative block h-[96%] aspect-[420/1040]">
                          <Image src={`/kp/glass-${b}.webp`} alt="" fill sizes="12vw" className="object-contain" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="kp-stage-container relative flex h-full items-center">
          <div className="relative h-[min(640px,78svh)] w-full md:h-[min(600px,72svh)]">
            {/* fruit art */}
            <div className="pointer-events-none absolute left-[58%] top-[60%] w-[140%] -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:top-1/2 md:w-[min(946px,100%)]">
              {FLAVOURS.map(({ key, Art }, i) => (
                <div key={key} data-art data-prehide={i ? "" : undefined} className={`will-change-transform ${i ? "absolute inset-0" : ""}`}>
                  <Art className="w-full" />
                </div>
              ))}
            </div>

            {/* the anchored glass bottle */}
            <div className="pointer-events-none absolute left-[60%] top-[60%] z-[15] h-[min(600px,56svh)] -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:top-1/2 md:h-[min(700px,78svh)]">
              <div data-bshift className="h-full will-change-transform">
                <div data-tilt className="relative h-full will-change-transform" style={{ aspectRatio: "420 / 1040" }}>
                  {FLAVOURS.map((f, i) => (
                    <Image
                      key={f.key}
                      data-bottle
                      src={f.img}
                      alt={`Kuća prirode Premium 200 ml — ${f.name}`}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 767px) 40vw, 300px"
                      className={`object-contain ${i ? "kp-refill" : ""}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* flavour 1 — name top-left, copy under it, specs bottom-right */}
            <div data-group className="absolute inset-0 z-10 flex flex-col justify-between">
              <div>
                <h2 className="kp-name">{f1.name}</h2>
                <p className="kp-body mt-[60px] hidden max-w-[22ch] md:block">{f1.desc}</p>
                <MobileSpecs items={f1.specs} className="mt-5" />
              </div>
              <Specs items={f1.specs} align="right" className="hidden md:block" />
              <p className="kp-ml self-end md:hidden">200 ml</p>
            </div>

            {/* flavour 2 — copy top-right, name crossing the bottle, specs bottom-left */}
            <div data-group data-prehide className="absolute inset-0 z-10 flex flex-col justify-between">
              <div className="flex flex-col items-end text-right lg:items-stretch lg:text-left">
                <p className="kp-body hidden max-w-[22ch] self-end md:block">{f2.desc}</p>
                <h2 className="kp-name md:mt-[60px] lg:pl-[29%]">{f2.name}</h2>
              </div>
              <Specs items={f2.specs} className="hidden md:block" />
              <div className="flex items-end justify-between md:hidden">
                <MobileSpecs items={f2.specs} />
                <p className="kp-ml">200 ml</p>
              </div>
            </div>

            {/* flavour 3 — copy top-left, name bottom-left, specs right (bottle moved right) */}
            <div data-group data-prehide className="absolute inset-0 z-10 flex flex-col justify-between">
              <p className="kp-body hidden max-w-[22ch] md:block">{f3.desc}</p>
              <MobileSpecs items={f3.specs} />
              <div className="flex items-end justify-between gap-6">
                <h2 className="kp-name">{f3.name}</h2>
                <Specs items={f3.specs} align="right" className="hidden md:block lg:mr-[2%]" />
                <p className="kp-ml md:hidden">200 ml</p>
              </div>
            </div>

            {/* set — four glass bottles rise in front of the word, then the HoReCa copy */}
            <div data-set data-prehide className="pointer-events-none absolute bottom-[-8%] right-[-4%] z-20 flex h-[52%] items-end justify-end will-change-transform md:right-[2%] md:h-[66%]">
              {SET.map((b, i) => (
                <span key={b} className={`relative block aspect-[420/1040] ${i === 1 || i === 2 ? "h-full" : "h-[90%]"} ${i ? "-ml-[3%]" : ""}`}>
                  <Image src={`/kp/glass-${b}.webp`} alt={`Kuća prirode Premium 200 ml — ${b}`} fill sizes="12vw" className="object-contain drop-shadow-[0_24px_24px_rgba(60,30,20,.18)]" />
                </span>
              ))}
            </div>
            <div data-setcopy data-prehide className="absolute bottom-0 left-0 z-30 max-w-[34ch] bg-[#F0E6D9] py-5 pr-6">
              <p className="kp-ml">HoReCa Premium</p>
              <p className="kp-body mt-3">Cijeđeni sokovi u elegantnim pakovanjima od 200 ml, za hotele, restorane i kafiće. 15 flašica u transportnom pakovanju.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ——— reduced motion: static compositions ——— */}
      <div className="hidden motion-reduce:block">
        {FLAVOURS.map((f, i) => (
          <article key={f.key} className="kp-stage-container grid min-h-[90svh] grid-cols-1 items-center gap-8 py-20 md:grid-cols-3" style={{ backgroundColor: f.bg }}>
            <div>
              <h2 className="kp-name">{f.name}</h2>
              <p className="kp-body mt-6 max-w-[22ch]">{f.desc}</p>
            </div>
            <div className="relative mx-auto aspect-[420/1040] h-[60svh]">
              <Image src={f.img} alt={`Kuća prirode Premium 200 ml — ${f.name}`} fill sizes="30vw" className={`object-contain ${i === 1 ? "-rotate-[12deg]" : i === 0 ? "rotate-[12deg]" : ""}`} />
            </div>
            <Specs items={f.specs} />
          </article>
        ))}
        <div className="kp-stage-container py-20">
          <p className="kp-ml">HoReCa Premium</p>
          <p className="kp-body mt-3 max-w-[40ch]">Cijeđeni sokovi u elegantnim pakovanjima od 200 ml, za hotele, restorane i kafiće.</p>
        </div>
      </div>
    </section>
  );
}
