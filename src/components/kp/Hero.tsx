"use client";

import { useCallback, useEffect, useRef } from "react";
import { Button } from "./Button";
import { SCENE, StagedScene } from "./StagedScene";
import { useLang } from "@/i18n/useLang";

/** Marks the scene ready once every photo is decoded; runs before hydration (inline) and after it (React). */
const REVEAL = `(function(g){if(!g)return;var im=g.querySelectorAll("img");function c(){for(var i=0;i<im.length;i++){if(!im[i].complete||!im[i].naturalWidth)return}g.setAttribute("data-ready","")}for(var i=0;i<im.length;i++){im[i].addEventListener("load",c)}c();setTimeout(function(){g.setAttribute("data-ready","")},8000)})(document.currentScript&&document.currentScript.parentNode)`;

const S = SCENE.hero;

/**
 * Hero, staged like a product photo (reference: kmbch): pink wall, lilac floor,
 * bottles on plinths and one lying in front. Headline top left, button bottom
 * left. Copy is server-rendered and visible from the first paint; the scene
 * appears only once all four photos are decoded, then rises in back to front.
 */
export function Hero() {
  const group = useRef<HTMLDivElement>(null);
  const { lang, t, r } = useLang();

  // Client-side navigation does not execute the inline script — same check here.
  const check = useCallback(() => {
    const g = group.current;
    if (!g) return;
    const imgs = g.querySelectorAll<HTMLImageElement>("img");
    if ([...imgs].every((img) => img.complete && img.naturalWidth > 0)) g.setAttribute("data-ready", "");
  }, []);
  useEffect(() => {
    check();
    const g = group.current;
    g?.querySelectorAll("img").forEach((img) => img.addEventListener("load", check));
    return () => g?.querySelectorAll("img").forEach((img) => img.removeEventListener("load", check));
  }, [check]);

  return (
    <section
      aria-labelledby="hero-title"
      className="kp-hero relative z-20 flex min-h-[100svh] flex-col overflow-hidden"
      style={{ background: `linear-gradient(${S.wall![0]}, ${S.wall![1]})` }}
    >
      <div className="kp-container relative z-10 flex flex-1 flex-col pt-[104px] md:pt-[128px] lg:pb-[88px]">
        <h1 id="hero-title" className="kp-hero-title">
          <span className="block text-[#1a1a1a]/25">Kuća prirode</span>
          <span className="block">{t("Priroda", "Nature")}</span>
          <span className="block">{t("u svakoj", "in every")}</span>
          <span className="block">{t("kapi.", "drop.")}</span>
        </h1>
        <div className="mt-6 lg:mt-auto">
          <p className="kp-body max-w-[26ch]">{t("Hladno cijeđeni sokovi od zrelog voća sa područja Bosne i Hercegovine.", "Cold-pressed juices from ripe fruit grown in Bosnia and Herzegovina.")}</p>
          <div className="mt-6">
            <Button href={r.products}>{t("Istraži proizvode", "Explore products")}</Button>
          </div>
        </div>
      </div>

      <div
        ref={group}
        suppressHydrationWarning
        className="kp-hero-group kp-hero-stage relative mt-6 w-full lg:absolute lg:bottom-0 lg:mt-0 lg:w-auto"
      >
        <noscript>
          <style>{`.kp-hero-group{visibility:visible!important}.kp-hero-group [data-rise],.kp-hero-group [data-backdrop]{opacity:1!important;transform:none!important;scale:1!important}`}</style>
        </noscript>
        <StagedScene scene={S} english={lang === "en"} bleed rise priority sizes="(max-width: 1023px) 30vw, 220px" className="h-full w-full lg:h-full lg:w-auto" />
        <script dangerouslySetInnerHTML={{ __html: REVEAL }} />
      </div>
    </section>
  );
}
