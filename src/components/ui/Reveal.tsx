"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Page-level motion helper.
 *  [data-r]       → staggered entrance on mount
 *  [data-rs]      → entrance when scrolled into view
 *  [data-split]   → masked char reveal on mount
 *  [data-float]   → idle floating
 *  [data-par]     → scroll parallax (value = strength)
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        const splits = q("[data-split]").map((el) => SplitText.create(el, { type: "lines,chars", mask: "lines" }));
        const tl = gsap.timeline({ delay: 0.1 });
        splits.forEach((s, i) => tl.from(s.chars, { yPercent: 115, stagger: 0.02, duration: 1.1, ease: "expo.out" }, i * 0.1));
        tl.from(q("[data-r]"), { y: 40, autoAlpha: 0, stagger: 0.07, duration: 1, ease: "expo.out" }, 0.15);
        q("[data-rs]").forEach((el) =>
          gsap.from(el, { y: 50, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }),
        );
        q("[data-float]").forEach((el, i) =>
          gsap.to(el, { y: i % 2 ? 12 : -14, rotation: i % 2 ? 1.5 : -1.5, duration: 3 + i * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut" }),
        );
        q("[data-par]").forEach((el) => {
          const s = Number((el as HTMLElement).dataset.par || 1);
          gsap.fromTo(el, { yPercent: -10 * s }, { yPercent: 10 * s, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        return () => splits.forEach((s) => s.revert());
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
