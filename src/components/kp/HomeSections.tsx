"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/motion/config";
import { Button } from "./Button";
import { SCENE, StagedScene } from "./StagedScene";
import { useLang } from "@/i18n/useLang";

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

/** Reference "Live happy, drink healthy": caps title, photo pair, then a bold lead and two short columns. */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const { lang, t } = useLang();
  useLightMotion(root);
  return (
    <section ref={root} className="kp-section bg-white">
      <div className="kp-container">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <h2 data-reveal className="kp-section-title md:col-span-7">
            <span className="block">{t("Hladno cijeđeno", "Cold-pressed")}</span>
            <span className="block">{t("od zrelog voća", "from ripe fruit")}</span>
          </h2>
          <p data-reveal className="kp-small max-w-[24ch] md:col-span-3 md:col-start-9">
            <span className="block">{t("Zrelo i prvoklasno voće i povrće sa područja Bosne i Hercegovine.", "Ripe, first-class fruit and vegetables from Bosnia and Herzegovina.")}</span>
          </p>
        </div>
        <div className="mt-12 grid grid-cols-12 items-start gap-4 md:mt-20 md:gap-6">
          <div data-par="60" className="col-span-12 md:col-span-9">
            <StagedScene scene={SCENE.flatlay} label={t("Četiri staklene flašice Kuća prirode Premium na narandžastoj podlozi", "Four Kuća prirode Premium glass bottles on an orange surface")} english={lang === "en"} sizes="(max-width: 767px) 45vw, 300px" />
          </div>
          <div data-par="120" className="col-span-5 col-start-8 md:col-span-3 md:col-start-auto md:mt-[6%]">
            <StagedScene scene={SCENE.flatlayDetail} label={t("Flašica soka od jagode izbliza", "A bottle of strawberry juice, close up")} english={lang === "en"} sizes="(max-width: 767px) 50vw, 300px" />
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-12">
          <div data-reveal className="md:col-span-9">
            <p className="kp-lead max-w-[26ch]">
              <span className="block">{t("Samo voće. Ništa više.", "Just fruit. Nothing more.")}</span>
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 md:max-w-[640px] md:gap-14">
              <p className="kp-small">{t("Sokovi od hladno cijeđenog voća su 100% prirodni, napravljeni od zrelog i zdravog voća.", "Our cold-pressed fruit juices are 100% natural, made from ripe, healthy fruit.")}</p>
              <p className="kp-small">{t("Hladno cijeđenje odvaja celulozu, a sok zadržava okus svježe ubranog voća.", "Cold pressing separates the pulp fibre, and the juice keeps the taste of freshly picked fruit.")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Reference "Say no more": headline right, copy left, large photo + small photo, caps statement bottom right. */
export function NoAdditives() {
  const root = useRef<HTMLElement>(null);
  const { lang, t } = useLang();
  useLightMotion(root);
  return (
    <section ref={root} className="bg-white pb-24 md:pb-40">
      <div className="kp-container">
        <h2 data-reveal className="kp-section-title kp-section-title--xl md:ml-[33%]">
          <span className="block">{t("Bez dodataka", "No additives")}</span>
        </h2>
        <div className="mt-14 grid grid-cols-12 gap-4 md:mt-28 md:gap-10">
          <div className="col-span-12 flex flex-col justify-between gap-10 md:col-span-4">
            <p data-reveal className="kp-small max-w-[30ch] md:mt-[22%]">
              <span className="block">{t("Prilikom punjenja ne dodajemo vodu, šećer, arome, sladila, aditive ni konzervans.", "When we bottle, we add no water, sugar, flavourings, sweeteners, additives or preservatives.")}</span>
            </p>
            <div data-par="70" className="hidden w-[78%] md:block">
              <StagedScene scene={SCENE.leaning} label={t("Tri flašice naslonjene na crveni zid", "Three bottles leaning against a red wall")} english={lang === "en"} sizes="15vw" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-8">
            <div data-par="100">
              <StagedScene scene={SCENE.row} label={t("Linija Premium: višnja, aronija, ananas i jagoda, jedna flašica položena ispred", "The Premium line: sour cherry, aronia, pineapple and strawberry, with one bottle lying in front")} english={lang === "en"} sizes="(max-width: 767px) 22vw, 160px" />
            </div>
            <p data-reveal className="kp-caps mt-12 max-w-[30ch] md:ml-auto md:mt-24 md:mr-0">
              <span className="block">{t("Bez dodatka vode, šećera, zaslađivača, konzervansa, vještačkih boja i aroma.", "No added water, sugar, sweeteners, preservatives, artificial colourings or flavourings.")}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Reference "No marketing jargon": lime band, one huge bottle lying across the
 * left edge (it slides in and settles its angle while the band scrolls in),
 * three-line caps title top right, a bold statement lower right.
 */
export function OnlyFruit() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();
  useLightMotion(root);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.fromTo(
          "[data-lying]",
          { xPercent: -22, rotate: 132 },
          { xPercent: 0, rotate: 118, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 0.6 } },
        );
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative overflow-hidden bg-[#EEF8C4] md:min-h-[100svh]">
      <div aria-hidden className="relative h-[340px] overflow-hidden md:absolute md:overflow-visible md:inset-y-0 md:left-0 md:h-auto md:w-1/2">
        <div className="kp-lying absolute left-[38%] top-1/2 md:left-[34%]">
          <div data-lying className="relative h-full w-full" style={{ transform: "rotate(118deg)" }}>
            <Image src="/kp/glass-aronija.webp" alt="" fill sizes="(max-width: 767px) 300px, 560px" className="kp-lying-shadow object-contain" />
          </div>
        </div>
      </div>
      <div className="kp-container relative grid py-20 md:min-h-[100svh] md:grid-cols-12 md:py-[120px]">
        <div className="flex flex-col justify-between gap-14 md:col-span-5 md:col-start-8">
          <div>
            <h2 data-reveal className="kp-section-title">
              <span className="block">{t("Svježina", "Freshness")}</span>
              <span className="block">{t("zatvorena", "sealed")}</span>
              <span className="block">{t("u staklu", "in glass")}</span>
            </h2>
            <p data-reveal className="kp-small mt-6 max-w-[34ch]">
              <span className="block">{t("Pasterizacija i staklena ambalaža čuvaju svježinu i kvalitet, bez upotrebe konzervansa.", "Pasteurisation and glass bottles keep the juice fresh and the quality high, with no preservatives.")}</span>
            </p>
          </div>
          <p data-reveal className="kp-lead max-w-[24ch] md:ml-[22%]">
            <span className="block">{t("Sok odmah nakon presovanja pasterizujemo do 85 °C i punimo u parom sterilisane staklene boce.", "Right after pressing, we pasteurise the juice at up to 85 °C and fill it into steam-sterilised glass bottles.")}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Reference "Why not try right now?": huge caps title left, one bottle rising from the bottom edge on the right. */
export function WhereCta() {
  const root = useRef<HTMLElement>(null);
  const { t, r } = useLang();
  useLightMotion(root);
  return (
    <section ref={root} className="relative overflow-hidden bg-[linear-gradient(180deg,#F6DC93,#EDC363)] md:min-h-[100svh]">
      <div className="kp-container relative grid pt-20 md:min-h-[100svh] md:grid-cols-12 md:items-center md:py-[120px]">
        <div className="relative z-10 md:col-span-7">
          <h2 data-reveal className="kp-section-title kp-section-title--xl">
            <span className="block">{t("Zašto ne", "Why not")}</span>
            <span className="block">{t("probati", "try it")}</span>
            <span className="block">{t("danas?", "today?")}</span>
          </h2>
          <div data-reveal className="mt-10 max-w-[34ch] md:mt-16">
            <p className="kp-small">{t("U velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u hotelima, restoranima i kafićima.", "In many supermarket chains and pharmacies across Bosnia and Herzegovina, and in hotels, restaurants and cafés.")}</p>
            <div className="mt-8">
              <Button href={r.where}>{t("Gdje kupiti", "Where to buy")}</Button>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="kp-rise relative mx-auto mt-10 md:mt-0">
        <div data-par="160" className="relative h-full w-full -rotate-[4deg]">
          <Image src="/kp/glass-ananas.webp" alt="" fill sizes="(max-width: 767px) 220px, 380px" className="kp-bottle-shadow object-contain object-top" />
        </div>
      </div>
    </section>
  );
}
