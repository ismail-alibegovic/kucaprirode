"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/motion/config";
import { Button } from "./Button";
import { SCENE, StagedScene } from "./StagedScene";

/**
 * Light motion used outside the signature stage:
 *  [data-reveal]   lines slide x 40→0 / opacity 0→1, 700 ms ease, 100 ms stagger (reference a-18)
 *  [data-par="n"]  gallery offset parallax: y n px → 0 while the section scrolls in (reference a-6)
 */
function useLightMotion(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const q = gsap.utils.selector(scope);
        q("[data-reveal]").forEach((block) => {
          const items = block.querySelectorAll(":scope > *");
          gsap.from(items, {
            x: 40,
            opacity: 0,
            duration: 0.7,
            ease: "power1.inOut",
            stagger: 0.1,
            scrollTrigger: { trigger: block, start: "top 85%" },
          });
        });
        q("[data-par]").forEach((el) => {
          const y = Number((el as HTMLElement).dataset.par);
          gsap.fromTo(el, { y }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 0.5 } });
        });
      });
    },
    { scope },
  );
}

/** Section 1 after the story: what goes into the bottles. */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="kp-section bg-white">
      <div className="kp-container">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 data-reveal className="kp-section-title md:col-span-8">
            <span className="block">Hladno cijeđeno</span>
            <span className="block">od zrelog voća</span>
          </h2>
          <p data-reveal className="kp-body max-w-[32ch] md:col-span-4">
            <span className="block">Zrelo i prvoklasno voće i povrće sa područja Bosne i Hercegovine.</span>
          </p>
        </div>
        <div className="mt-12 grid grid-cols-12 items-start gap-4 md:mt-16 md:gap-6">
          <div data-par="60" className="col-span-12 md:col-span-9">
            <StagedScene scene={SCENE.flatlay} label="Četiri staklene flašice Kuća prirode Premium na narandžastoj podlozi" sizes="(max-width: 767px) 45vw, 300px" />
          </div>
          <div data-par="120" className="col-span-5 col-start-8 md:col-span-3 md:col-start-auto md:mt-[12%]">
            <StagedScene scene={SCENE.flatlayDetail} label="Flašica soka od jagode izbliza" sizes="(max-width: 767px) 50vw, 300px" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Reference "Say no more": headline right, copy left, large photo + small photo. */
export function NoAdditives() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="bg-white pb-20 md:pb-32">
      <div className="kp-container">
        <h2 data-reveal className="kp-section-title md:ml-[33%]">
          <span className="block">Bez dodataka</span>
        </h2>
        <div className="mt-12 grid grid-cols-12 gap-4 md:mt-20 md:gap-10">
          <div className="col-span-12 flex flex-col justify-between gap-10 md:col-span-4">
            <p data-reveal className="kp-body max-w-[30ch] md:mt-4">
              <span className="block">
                Prilikom punjenja ne dodajemo vodu, šećer, arome, sladila, aditive ni konzervans. Sok odmah nakon presovanja pasterizujemo do 85 °C i punimo u parom sterilisane staklene boce.
              </span>
            </p>
            <div data-par="70" className="hidden w-[78%] md:block">
              <StagedScene scene={SCENE.leaning} label="Tri flašice naslonjene na crveni zid" sizes="15vw" />
            </div>
          </div>
          <div data-par="100" className="col-span-12 md:col-span-8">
            <StagedScene scene={SCENE.row} label="Linija Premium: višnja, aronija, ananas i jagoda, jedna flašica položena ispred" sizes="(max-width: 767px) 22vw, 160px" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Lime band: one tilted glass bottle at a sensible size next to the statement. */
export function OnlyFruit() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="kp-section relative overflow-hidden bg-[#EEF5C9]">
      <div className="kp-container grid items-center gap-12 md:grid-cols-12">
        <div aria-hidden className="relative mx-auto flex h-[340px] w-full items-end justify-center md:col-span-6 md:h-[560px]">
          <div className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCE9A6]" />
          <div data-par="50" className="relative h-full -rotate-[10deg]" style={{ aspectRatio: "420 / 1040" }}>
            <Image src="/kp/glass-jagoda.webp" alt="" fill sizes="260px" className="kp-bottle-shadow object-contain" />
          </div>
        </div>
        <div className="relative md:col-span-5 md:col-start-8">
          <h2 data-reveal className="kp-section-title">
            <span className="block">Samo</span>
            <span className="block">voće.</span>
          </h2>
          <p data-reveal className="kp-body mt-6 max-w-[38ch]">
            <span className="block">
              Hladno cijeđenje odvaja celulozu, a sok zadržava okus svježe ubranog voća. Pasterizacija i staklena ambalaža čuvaju svježinu i kvalitet — bez upotrebe konzervansa.
            </span>
          </p>
          <p data-reveal className="kp-statement mt-10 max-w-[26ch]">
            <span className="block">Bez dodatka vode, šećera, zaslađivača, konzervansa, vještačkih boja i aroma.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Closing call to action with the same three complete bottles as the hero. */
export function WhereCta() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="kp-section relative overflow-hidden bg-[#F6E3B4]">
      <div className="kp-container grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 data-reveal className="kp-section-title kp-section-title--xl">
            <span className="block">Zašto ne</span>
            <span className="block">probati</span>
            <span className="block">danas?</span>
          </h2>
          <div data-reveal className="mt-10 max-w-[38ch]">
            <p className="kp-body">U velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u hotelima, restoranima i kafićima.</p>
            <div className="mt-8">
              <Button href="/gdje-kupiti">Gdje kupiti</Button>
            </div>
          </div>
        </div>
        <ul aria-hidden className="relative flex h-[min(300px,calc((100vw-40px)*0.8))] items-end justify-center gap-1 md:col-span-5 md:h-[min(440px,calc((100vw-80px)*0.32))]">
          {["aronija", "ananas", "jagoda"].map((k, i) => (
            <li key={k} className={`relative ${i === 1 ? "h-full" : "h-[86%]"}`} style={{ aspectRatio: "420 / 1040" }}>
              <Image src={`/kp/glass-${k}.webp`} alt="" fill sizes="180px" className="kp-bottle-shadow object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
