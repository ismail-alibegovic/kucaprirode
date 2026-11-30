"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

declare global {
  interface Window {
    __kpIntroDone?: boolean;
  }
}

export const INTRO_EVENT = "kp:intro-done";

export function onIntroDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__kpIntroDone) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener(INTRO_EVENT, h, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, h);
}

function finish() {
  window.__kpIntroDone = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
}

/**
 * Branded intro (~1.6s): shield drops in, wordmark letters rise,
 * a counter runs, then the panel wipes upward to reveal the hero.
 * Plays once per session; skipped entirely for reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem("kp-intro") === "1";
      } catch {}
      if (reduce || seen || window.__kpIntroDone) {
        setGone(true);
        finish();
        return;
      }
      try {
        sessionStorage.setItem("kp-intro", "1");
      } catch {}

      const counter = { v: 0 };
      const num = root.current!.querySelector("[data-count]")!;
      const tl = gsap.timeline({
        onComplete: () => setGone(true),
      });
      tl.from("[data-shield]", { scale: 0.4, rotate: -18, yPercent: 40, autoAlpha: 0, duration: 0.9, ease: "back.out(1.8)" })
        .from("[data-char]", { yPercent: 120, stagger: 0.035, duration: 0.7, ease: "expo.out" }, 0.2)
        .to(counter, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, "0")) }, 0)
        .to("[data-shield]", { scale: 0.7, yPercent: -30, duration: 0.6, ease: "power3.in" }, 1.15)
        .to("[data-char]", { yPercent: -120, stagger: 0.02, duration: 0.45, ease: "power3.in" }, 1.15)
        .add(finish, 1.35)
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 1.3);
    },
    { scope: root },
  );

  if (gone) return null;
  const word = "Kuća prirode";
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-brand text-paper"
      style={{ clipPath: "inset(0 0 0 0)" }}
      aria-hidden
    >
      <div data-shield className="relative h-28 w-28 md:h-36 md:w-36">
        <Image src="/brand/logo.png" alt="" fill sizes="144px" className="object-contain" priority />
      </div>
      <p className="display mt-6 flex text-[clamp(28px,5vw,64px)]" aria-label={word}>
        {word.split("").map((c, i) => (
          <span key={i} className="line-mask inline-block">
            <span data-char className="inline-block">
              {c === " " ? " " : c}
            </span>
          </span>
        ))}
      </p>
      <span data-count className="condensed absolute bottom-6 right-gutter text-[clamp(40px,8vw,120px)] opacity-90" style={{ right: "var(--gutter)" }}>
        000
      </span>
      <span className="eyebrow absolute bottom-8 left-0 opacity-70" style={{ left: "var(--gutter)" }}>
        Hladno cijeđeni sokovi · Tarčin, BiH
      </span>
    </div>
  );
}
