"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { HERO_INTRO, STORY } from "@/motion/config";
import { Button } from "./Button";

/**
 * Group composition, back → front. Depth is carried by three cues together:
 * size (64 → 100 %), a higher ground line for bottles further back, and overlap.
 * Aronija stands in front because it is the bottle the flavour story starts with.
 * Positions are % of the group box (left = bottle centre, bottom = ground line).
 */
const GROUP = [
  { key: "visnja", name: "Višnja", h: 62, left: 17, bottom: 15, lean: -2, z: 10 },
  { key: "jagoda", name: "Jagoda", h: 80, left: 32, bottom: 7.5, lean: 3, z: 20 },
  { key: "ananas", name: "Ananas", h: 84, left: 80, bottom: 5, lean: -3, z: 20 },
  { key: "aronija", name: "Aronija, borovnica, crna ribizla", h: 100, left: 56, bottom: 0, lean: -5, z: 30 },
] as const;

/** Marks the group ready once every photo is decoded; runs before hydration (inline) and after it (React). */
const REVEAL = `(function(g){if(!g)return;var im=g.querySelectorAll("img");function c(){for(var i=0;i<im.length;i++){if(!im[i].complete||!im[i].naturalWidth)return}g.setAttribute("data-ready","")}for(var i=0;i<im.length;i++){im[i].addEventListener("load",c)}c();setTimeout(function(){g.setAttribute("data-ready","")},8000)})(document.currentScript&&document.currentScript.parentNode)`;

/**
 * Hero — headline, description and button are server-rendered and visible from
 * the first paint. The bottle group (with its backdrop) is shown only once all
 * four photos are decoded, and then rises in as one group, back to front (CSS
 * transition, independent of hydration), so a slow connection never shows one
 * bottle next to an empty backdrop.
 */
export function Hero() {
  const group = useRef<HTMLDivElement>(null);

  // Client-side navigation does not execute the inline script — same check here.
  const check = useCallback(() => {
    const g = group.current;
    if (!g) return;
    const imgs = g.querySelectorAll<HTMLImageElement>("img");
    if ([...imgs].every((img) => img.complete && img.naturalWidth > 0)) g.setAttribute("data-ready", "");
  }, []);
  useEffect(check, [check]);

  return (
    <section aria-labelledby="hero-title" className="relative z-20 overflow-hidden" style={{ backgroundColor: STORY.bg[0] }}>
      <div className="kp-container relative grid items-center gap-8 pb-10 pt-[108px] md:pt-[140px] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-6 lg:py-[112px]">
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

        <div
          ref={group}
          suppressHydrationWarning
          className="kp-hero-group relative mx-auto h-[min(50svh,420px,calc((100vw-40px)*1.05))] w-full max-w-[560px] md:h-[min(56svh,500px)] lg:col-span-7 lg:h-[min(76svh,660px)] lg:max-w-[700px]"
        >
          <noscript>
            <style>{`.kp-hero-group{visibility:visible!important}.kp-hero-group [data-rise]{opacity:1!important;transform:none!important}`}</style>
          </noscript>
          <div data-backdrop aria-hidden className="absolute left-[52%] top-[48%] aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7D0EF]" />
          {GROUP.map((b, i) => (
            <div
              key={b.key}
              className="absolute"
              style={{ left: `${b.left}%`, bottom: `${b.bottom}%`, height: `${b.h}%`, aspectRatio: "420 / 1040", zIndex: b.z, translate: "-50% 0" }}
            >
              <div data-rise className="h-full" style={{ transitionDelay: `${i * HERO_INTRO.stagger}s` }}>
                <div aria-hidden className="kp-ground absolute -bottom-[3%] left-1/2 h-[7%] w-[150%] -translate-x-1/2" />
                <div className="relative h-full" style={{ rotate: `${b.lean}deg`, transformOrigin: "50% 100%" }}>
                  <Image
                    src={`/kp/glass-${b.key}.webp`}
                    alt={`Kuća prirode Premium 200 ml — ${b.name}`}
                    fill
                    preload
                    loading="eager"
                    onLoad={check}
                    sizes="(max-width: 1023px) 40vw, 280px"
                    className="kp-bottle-shadow object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
          <script dangerouslySetInnerHTML={{ __html: REVEAL }} />
        </div>
      </div>
    </section>
  );
}
