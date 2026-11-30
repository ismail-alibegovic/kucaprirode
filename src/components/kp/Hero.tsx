"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HERO_INTRO, MEDIA } from "@/motion/config";
import { Button } from "./Button";

const LINES = [
  { text: "Kuća prirode", ghost: true },
  { text: "Priroda" },
  { text: "u svakoj" },
  { text: "kapi." },
];

/* Desktop photo anchoring: the bottle group centre (x = 1745 px of the
   2820×760 graded set image) is placed at 59 % of the viewport width. */
const PHOTO = { w: 2820, h: 760, anchorX: 1745, at: 59 };

/**
 * Hero — reference structure: full-bleed studio photograph, condensed
 * uppercase headline top-left with a ghost brand line, one CTA bottom-left.
 * Load choreography (reference a-18): lines x 40→0 / opacity 0→1, 700 ms
 * `ease`, staggered 100 ms; CTA starts at 600 ms. Nothing else moves; the
 * section scrolls away natively.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const q = gsap.utils.selector(root);
        const lines = q("[data-line]");
        const cta = q("[data-cta]");
        gsap.set([...lines, ...cta], { x: HERO_INTRO.lineOffsetX, opacity: 0 });
        const tl = gsap.timeline({ paused: true });
        tl.to(lines, { x: 0, opacity: 1, duration: HERO_INTRO.lineDuration / 1000, ease: "power1.inOut", stagger: HERO_INTRO.lineStagger / 1000 }, 0).to(
          cta,
          { x: 0, opacity: 1, duration: HERO_INTRO.ctaDuration / 1000, ease: "none" },
          HERO_INTRO.ctaDelay / 1000,
        );
        // Start once the photograph is decoded (as in the reference the copy
        // reveals over a visible set), but never wait longer than maxPhotoWait.
        const img = q("[data-hero-photo]").find((el) => (el as HTMLElement).offsetParent !== null) as HTMLImageElement | undefined;
        let started = false;
        const start = () => {
          if (started) return;
          started = true;
          tl.play();
        };
        const timer = window.setTimeout(start, HERO_INTRO.maxPhotoWait);
        if (img) {
          if (img.complete) {
            if (img.decode) img.decode().then(start, start);
            else start();
          } else img.addEventListener("load", start, { once: true });
        } else start();
        return () => window.clearTimeout(timer);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative z-20 overflow-hidden bg-white lg:h-[100svh] lg:min-h-[650px] lg:bg-[#EDD3E3]">
      {/* Desktop/tablet: full-bleed set photograph */}
      <div aria-hidden className="absolute inset-0 hidden lg:block">
        <Image
          data-hero-photo
          src="/kp/hero-set-desktop.webp"
          alt=""
          width={PHOTO.w}
          height={PHOTO.h}
          priority
          unoptimized
          className="absolute top-0 h-full w-auto max-w-none select-none"
          style={{ left: `calc(${PHOTO.at}vw - ${(PHOTO.anchorX / PHOTO.h) * 100}svh)` }}
        />
      </div>

      <div className="kp-container relative flex flex-col pt-[100px] md:pt-[140px] lg:h-full lg:justify-between lg:pb-[130px] xl:pt-[166px]">
        <h1 id="hero-title" className="kp-hero-title ml-[35px] md:ml-[60px] lg:ml-0">
          {LINES.map((l) => (
            <span key={l.text} data-line className={`block ${l.ghost ? "whitespace-nowrap text-ink/[.14]" : ""}`}>
              {l.text}
            </span>
          ))}
        </h1>
        <div data-cta className="-mx-5 mt-12 md:mx-0 md:ml-[60px] md:mt-[60px] lg:ml-0 lg:mt-0">
          <Button href="/proizvodi" className="w-full md:w-auto">
            Istraži proizvode
          </Button>
        </div>
      </div>

      {/* Mobile: photograph in its own box under the copy (reference mobile layout) */}
      <div className="relative mt-0 h-[480px] overflow-hidden md:mt-12 md:h-[640px] lg:hidden">
        <Image data-hero-photo src="/kp/hero-set-mobile.webp" alt="Kuća prirode Premium sokovi: Aronija, Ananas i Višnja" fill priority sizes="100vw" className="origin-[40%_92%] scale-[1.6] object-cover object-[40%_100%] md:scale-[1.3]" />
      </div>
      <span className="sr-only">Hladno cijeđeni sokovi Kuća prirode — Aronija, Ananas i Jagoda na studijskom setu.</span>
    </section>
  );
}
