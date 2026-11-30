"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, HERO_INTRO, MEDIA } from "@/motion/config";
import { STORY } from "@/motion/config";
import { Button } from "./Button";

const BOTTLES = [
  { key: "aronija", alt: "Kuća prirode Premium 200 ml — Aronija, borovnica, crna ribizla", size: "h-[86%]", z: "z-10", lean: "-rotate-[3deg]" },
  { key: "ananas", alt: "Kuća prirode Premium 200 ml — Ananas", size: "h-full", z: "z-20", lean: "" },
  { key: "jagoda", alt: "Kuća prirode Premium 200 ml — Jagoda", size: "h-[86%]", z: "z-10", lean: "rotate-[3deg]" },
] as const;

/**
 * Hero — headline, one-sentence description and the button are plain,
 * server-rendered content that is visible from the first paint. Only the three
 * glass bottles get a short rise on load (they never start invisible).
 * Composition: copy left, three complete bottles right, same lilac as the first
 * flavour scene so the hero flows into it without a seam.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const items = gsap.utils.selector(root)("[data-rise]");
        gsap.from(items, { y: HERO_INTRO.bottleRise, duration: HERO_INTRO.duration, stagger: HERO_INTRO.stagger, ease: EASE.out, clearProps: "transform" });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative z-20 overflow-hidden" style={{ backgroundColor: STORY.bg[0] }}>
      <div className="kp-container relative grid items-center gap-10 pb-12 pt-[108px] md:pt-[140px] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-6 lg:py-[128px]">
        <div className="relative z-10 lg:col-span-5">
          <h1 id="hero-title" className="kp-hero-title">
            <span className="block">Priroda</span>
            <span className="block">u svakoj</span>
            <span className="block">kapi.</span>
          </h1>
          <p className="kp-body mt-6 max-w-[30ch] text-[18px] leading-[28px] md:text-[20px] md:leading-[30px]">
            Hladno cijeđeni sokovi od zrelog voća sa područja Bosne i Hercegovine.
          </p>
          <div className="mt-8">
            <Button href="/proizvodi">Istraži proizvode</Button>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          {/* soft backdrop + shared ground */}
          <div aria-hidden className="absolute left-1/2 top-[46%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7D0EF] lg:w-[88%]" />
          <div aria-hidden className="kp-ground absolute bottom-[1%] left-1/2 h-[7%] w-[86%] -translate-x-1/2" />
          <ul className="relative flex h-[min(44svh,calc((100vw-40px)*0.8),300px)] items-end justify-center gap-[2%] md:h-[min(56svh,460px)] lg:h-[min(66svh,600px)]">
            {BOTTLES.map((b) => (
              <li key={b.key} data-rise className={`relative ${b.size} ${b.z} ${b.lean}`} style={{ aspectRatio: "420 / 1040" }}>
                <Image
                  src={`/kp/glass-${b.key}.webp`}
                  alt={b.alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 30vw, 260px"
                  className="kp-bottle-shadow object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
