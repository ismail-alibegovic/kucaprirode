"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA, P_VH, STAGE, STAGE_P_TOTAL } from "@/motion/config";
import { AronijaArt, JagodaArt } from "./FruitArt";

/* Verified copy — kucaprirode.ba/pet-premium */
const FLAVOURS = [
  {
    key: "aronija",
    name: "Aronija",
    img: "/kp/pet-aronija.webp",
    bg: "#F1E3F5",
    desc: "Svježe bobice aronije, borovnice i crne ribizle, cijeđene uz sok grožđa i jabuke.",
    specs: ["aronija, borovnica, crna ribizla 52 %", "jabuka i grožđe 48 %", "nefiltriran, pasterizovan"],
  },
  {
    key: "jagoda",
    name: "Jagoda",
    img: "/kp/pet-jagoda.webp",
    bg: "#FFD9D4",
    desc: "Mljevene svježe jagode uz cijeđeni sok grožđa i jabuke — žitko, slatko i kiselkasto.",
    specs: ["mljevena jagoda 55 %", "cijeđeni sok grožđa i jabuke 45 %", "pasterizovan, nefiltriran"],
  },
] as const;

function Specs({ items, align = "left", className = "" }: { items: readonly string[]; align?: "left" | "right"; className?: string }) {
  return (
    <div className={`w-[150px] md:w-[220px] ${align === "right" ? "ml-auto" : ""} ${className}`}>
      <p className="kp-ml pb-2 md:pb-4">330 ml</p>
      <ul className="kp-specs">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Storytelling stage, Phase 2 scope: hero → Aronija → Jagoda.
 * One scrubbed master timeline in reference progress units (p); the bottle is
 * a single anchored object that tilts through upright while the flavour is
 * refilled inside the identical PET 330 ml silhouette (see motion spec §B).
 */
export function FlavorStage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, mobile: MEDIA.mobile }, (ctx) => {
        const { motion, mobile } = ctx.conditions as { motion: boolean; mobile: boolean };
        if (!motion) return;
        const q = gsap.utils.selector(root);
        const [g1, g2] = q("[data-group]");
        const [a1, a2] = q("[data-art]");
        const tilt = q("[data-tilt]")[0];
        const [b1, b2] = q("[data-bottle]");
        const t = STAGE.tilt;
        const start = mobile ? t.startMobile : t.start;
        const end = mobile ? t.endMobile : t.end;

        // Initial (p = 0) state
        gsap.set(g1, { y: STAGE.enter.groupY, opacity: 1 });
        gsap.set(a1, { scale: STAGE.enter.artScale, opacity: 1 });
        gsap.set(g2, { y: STAGE.in2.groupY, opacity: 0 });
        gsap.set(a2, { scale: STAGE.art2.artScale, opacity: 0 });
        gsap.set(tilt, { rotation: start });
        gsap.set(b2, { "--fill": `${-STAGE.refill.edge}%` });
        gsap.set(root.current, { backgroundColor: FLAVOURS[0].bg });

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
        const D = (a: number, b: number) => b - a;

        tl.addLabel("enter", STAGE.enter.from)
          .to(g1, { y: 0, duration: D(STAGE.enter.from, STAGE.enter.to) }, "enter")
          .to(a1, { scale: 1, duration: D(STAGE.enter.from, STAGE.enter.to) }, "enter")
          // bottle tilt: start → upright at mid → end (continuous, two eased halves)
          .addLabel("tilt", t.from)
          .to(tilt, { rotation: 0, duration: D(t.from, t.mid), ease: "power1.inOut" }, "tilt")
          .to(tilt, { rotation: end, duration: D(t.mid, t.to), ease: "power1.inOut" }, t.mid)
          // flavour 1 leaves
          .addLabel("out1", STAGE.out1.from)
          .to(g1, { y: STAGE.out1.groupY, opacity: 0, duration: D(STAGE.out1.from, STAGE.out1.to) }, "out1")
          .to(a1, { scale: STAGE.out1.artScale, opacity: 0, duration: D(STAGE.out1.from, STAGE.out1.to) }, "out1")
          // refill: next flavour rises inside the same silhouette while upright
          .addLabel("refill", STAGE.refill.from)
          .to(b2, { "--fill": "100%", duration: D(STAGE.refill.from, STAGE.refill.to), ease: "power1.inOut" }, "refill")
          .set(b1, { opacity: 0 }, STAGE.refill.to)
          // background + flavour 2 arrives
          .addLabel("in2", STAGE.in2.from)
          .to(root.current, { backgroundColor: FLAVOURS[1].bg, duration: D(STAGE.bg.from, STAGE.bg.to), ease: "none" }, STAGE.bg.from)
          .to(g2, { y: 0, opacity: 1, duration: D(STAGE.in2.from, STAGE.in2.to) }, "in2")
          .addLabel("art2", STAGE.art2.from)
          .to(a2, { scale: 1, opacity: 1, duration: D(STAGE.art2.from, STAGE.art2.to) }, "art2")
          // rest until the end of the implemented range
          .addLabel("rest", STAGE.art2.to)
          .to({}, { duration: STAGE_P_TOTAL - tl.duration() });
      });
    },
    { scope: root },
  );

  const [f1, f2] = FLAVOURS;

  return (
    <section
      ref={root}
      id="okusi"
      aria-label="Okusi PET Premium 330 ml"
      className="kp-stage relative z-10 motion-reduce:!h-auto"
      style={{ backgroundColor: f1.bg, height: `calc(${STAGE_P_TOTAL * P_VH + 100}svh)` }}
    >
      {/* ——— Scroll-driven stage ——— */}
      <div className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:hidden">
        <div className="kp-stage-container relative flex h-full items-center">
          <div className="relative h-[min(640px,78svh)] w-full md:h-[min(600px,72svh)]">
            {/* fruit art, centred behind the bottle (reference berry box 946×719) */}
            <div className="pointer-events-none absolute left-[58%] top-[60%] w-[140%] -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:top-1/2 md:w-[min(946px,100%)]">
              <div data-art className="will-change-transform">
                <AronijaArt className="w-full" />
              </div>
              <div data-art className="absolute inset-0 will-change-transform">
                <JagodaArt className="w-full" />
              </div>
            </div>

            {/* bottle: one anchored object; tilt wrapper holds both fills */}
            <div className="pointer-events-none absolute left-[60%] top-[60%] z-[15] h-[min(600px,56svh)] -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:top-1/2 md:h-[min(680px,76svh)]">
              <div data-tilt className="relative h-full will-change-transform" style={{ aspectRatio: "400 / 600" }}>
                <Image data-bottle src={f1.img} alt={`Kuća prirode PET Premium 330 ml — ${f1.name}`} fill priority sizes="(max-width: 767px) 60vw, 460px" className="object-contain" />
                <Image
                  data-bottle
                  src={f2.img}
                  alt={`Kuća prirode PET Premium 330 ml — ${f2.name}`}
                  fill
                  sizes="(max-width: 767px) 60vw, 460px"
                  className="kp-refill object-contain"
                />
              </div>
            </div>

            {/* flavour 1 — name top-left, copy under it, specs bottom-right */}
            <div data-group className="absolute inset-0 z-10 flex flex-col justify-between">
              <div>
                <h2 className="kp-name">{f1.name}</h2>
                <p className="kp-body mt-[60px] hidden max-w-[22ch] md:block">{f1.desc}</p>
                {/* mobile: spec list sits under the name (reference mobile layout) */}
                <ul className="kp-specs mt-5 max-w-[15ch] md:hidden">
                  {f1.specs.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <Specs items={f1.specs} align="right" className="relative z-20 hidden md:block" />
              <p className="kp-ml self-end md:hidden">330 ml</p>
            </div>

            {/* flavour 2 — copy top-right, name right-aligned below, specs bottom-left */}
            <div data-group className="absolute inset-0 z-10 flex flex-col justify-between">
              <div className="flex flex-col items-end text-right lg:items-stretch lg:text-left">
                <p className="kp-body hidden max-w-[22ch] self-end md:block">{f2.desc}</p>
                {/* desktop: the word starts at 29 % so the bottle crosses its middle letters, as in the reference */}
                <h2 className="kp-name md:mt-[60px] lg:pl-[29%]">{f2.name}</h2>
              </div>
              <Specs items={f2.specs} className="relative z-20 hidden md:block" />
              <div className="flex items-end justify-between md:hidden">
                <ul className="kp-specs max-w-[15ch]">
                  {f2.specs.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="kp-ml">330 ml</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ——— Reduced motion: static compositions, same content ——— */}
      <div className="hidden motion-reduce:block">
        {FLAVOURS.map((f, i) => (
          <article key={f.key} className="kp-stage-container grid min-h-[90svh] grid-cols-1 items-center gap-8 py-20 md:grid-cols-3" style={{ backgroundColor: f.bg }}>
            <div>
              <h2 className="kp-name">{f.name}</h2>
              <p className="kp-body mt-6 max-w-[22ch]">{f.desc}</p>
            </div>
            <div className="relative mx-auto aspect-[2/3] h-[60svh]">
              <Image src={f.img} alt={`Kuća prirode PET Premium 330 ml — ${f.name}`} fill sizes="40vw" className={`object-contain ${i ? "-rotate-[12deg]" : "rotate-[12deg]"}`} />
            </div>
            <Specs items={f.specs} />
          </article>
        ))}
      </div>
    </section>
  );
}
