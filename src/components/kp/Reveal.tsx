"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/motion/config";

/**
 * Light motion for secondary pages (reference a-18 / a-6 vocabulary only):
 *  [data-reveal]  direct children slide x 40→0, opacity 0→1, 700 ms ease, 100 ms stagger
 *  [data-par="n"] image offset parallax y n px → 0 while entering
 *  [data-lift]    product tiles rise y 40→0 with opacity as they enter (batched)
 */
export function RevealScope({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const q = gsap.utils.selector(root);
        q("[data-reveal]").forEach((block) => {
          gsap.from(block.querySelectorAll(":scope > *"), {
            x: 40,
            opacity: 0,
            duration: 0.7,
            ease: "power1.inOut",
            stagger: 0.1,
            scrollTrigger: { trigger: block, start: "top 88%" },
          });
        });
        q("[data-par]").forEach((el) => {
          const y = Number((el as HTMLElement).dataset.par);
          gsap.fromTo(el, { y }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 0.5 } });
        });
        const tiles = q("[data-lift]");
        if (tiles.length) {
          gsap.set(tiles, { y: 40, opacity: 0 });
          ScrollTrigger.batch(tiles, {
            start: "top 92%",
            onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 0.7, ease: "power1.out", stagger: 0.08, overwrite: true }),
          });
        }
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
