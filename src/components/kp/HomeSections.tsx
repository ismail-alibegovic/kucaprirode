"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/motion/config";
import { Button } from "./Button";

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

/** Reference "Live happy / drink healthy" + gallery. */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="bg-white py-24 md:py-32">
      <div className="kp-container">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 data-reveal className="kp-section-title md:col-span-8">
            <span className="block">Hladno cijeđeno</span>
            <span className="block">od zrelog voća</span>
          </h2>
          <p data-reveal className="kp-body max-w-[30ch] md:col-span-4">
            <span className="block">Zrelo i prvoklasno voće i povrće sa područja Bosne i Hercegovine.</span>
          </p>
        </div>
        <div className="mt-16 grid grid-cols-12 items-start gap-4 md:mt-24 md:gap-10">
          <div data-par="100" className="relative col-span-12 aspect-[1920/1294] overflow-hidden md:col-span-9">
            <Image src="/kp/photo-voce.webp" alt="Voće koje koristimo: naranča, jagoda, jabuka, ananas, kruška, breskva" fill sizes="(max-width: 767px) 100vw, 70vw" className="object-cover" />
          </div>
          <div data-par="160" className="relative col-span-7 col-start-6 aspect-square overflow-hidden md:col-span-3 md:col-start-auto md:mt-24">
            <Image src="/kp/photo-voce-gomila.webp" alt="Svježe voće za cijeđenje" fill sizes="(max-width: 767px) 60vw, 25vw" className="object-cover object-[50%_100%] scale-[1.35] origin-bottom" />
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
    <section ref={root} className="bg-white pb-24 md:pb-32">
      <div className="kp-container">
        <h2 data-reveal className="kp-section-title md:ml-[33%]">
          <span className="block">Bez dodataka</span>
        </h2>
        <div className="mt-12 grid grid-cols-12 gap-4 md:mt-20 md:gap-10">
          <div className="col-span-12 flex flex-col justify-between gap-10 md:col-span-4">
            <p data-reveal className="kp-body max-w-[30ch] md:mt-[40%]">
              <span className="block">
                Prilikom punjenja ne dodajemo vodu, šećer, arome, sladila, aditive ni konzervans. Sok odmah nakon presovanja pasterizujemo do 85 °C i punimo u parom sterilisane staklene boce.
              </span>
            </p>
            <div data-par="70" className="relative hidden aspect-[799/600] overflow-hidden md:block">
              <Image src="/kp/photo-vocnjak.webp" alt="Berba jabuka u korpu" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          <div data-par="100" className="relative col-span-12 aspect-[1440/671] overflow-hidden md:col-span-8">
            <Image src="/kp/photo-asortiman.webp" alt="Asortiman Kuća prirode: Car prirode, Premium 200 ml i Domaće" fill sizes="(max-width: 767px) 100vw, 65vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Reference lime band with an oversized lying bottle bleeding off the left edge. */
export function OnlyFruit() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="relative overflow-hidden bg-[#EEF5C9]">
      <div className="kp-container relative grid min-h-[100svh] items-end pb-24 pt-[78vw] md:items-center md:py-24 md:grid-cols-12">
        <div aria-hidden className="pointer-events-none absolute left-[-18%] top-[-14%] h-[105vw] -rotate-[62deg] md:left-[-22%] md:top-1/2 md:h-[150svh] md:max-h-[1500px] md:-translate-y-1/2">
          <div data-par="80" className="relative h-full aspect-[420/1040]">
            <Image src="/kp/glass-jagoda.webp" alt="" fill sizes="60vw" className="object-contain drop-shadow-[0_60px_50px_rgba(40,60,10,.28)]" />
          </div>
        </div>
        <div className="relative md:col-span-5 md:col-start-8">
          <h2 data-reveal className="kp-section-title">
            <span className="block">Samo</span>
            <span className="block">voće.</span>
          </h2>
          <p data-reveal className="kp-body mt-8 max-w-[34ch]">
            <span className="block">
              Hladno cijeđenje odvaja celulozu, a sok zadržava okus svježe ubranog voća. Pasterizacija i staklena ambalaža čuvaju svježinu i kvalitet — bez upotrebe konzervansa.
            </span>
          </p>
          <p data-reveal className="kp-statement mt-16 max-w-[24ch] md:ml-[20%]">
            <span className="block">Bez dodatka vode, šećera, zaslađivača, konzervansa, vještačkih boja i aroma.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Reference closing CTA: big headline, short copy, black button, product on the right. */
export function WhereCta() {
  const root = useRef<HTMLElement>(null);
  useLightMotion(root);
  return (
    <section ref={root} className="relative overflow-hidden bg-[#F2C766]">
      <div className="kp-container relative grid min-h-[100svh] items-start pb-[46svh] pt-24 md:items-center md:py-24 md:grid-cols-12">
        <div className="relative z-10 md:col-span-7">
          <h2 data-reveal className="kp-section-title kp-section-title--xl">
            <span className="block">Zašto ne</span>
            <span className="block">probati</span>
            <span className="block">danas?</span>
          </h2>
          <div data-reveal className="mt-16 max-w-[34ch]">
            <p className="kp-body">U velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u hotelima, restoranima i kafićima.</p>
            <div className="mt-8">
              <Button href="/gdje-kupiti">Gdje kupiti</Button>
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-[-6%] right-[-12%] h-[42%] md:bottom-[-12%] md:right-[4%] md:h-[115%]">
          <div data-par="120" className="relative h-full aspect-[420/1040] rotate-[8deg]">
            <Image src="/kp/glass-ananas.webp" alt="" fill sizes="35vw" className="object-contain drop-shadow-[0_40px_40px_rgba(80,50,0,.25)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
