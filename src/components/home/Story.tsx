"use client";

import Image from "next/image";
import { useRef } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { Doodle } from "@/components/ui/FruitArt";

const t = getDictionary("bs");

/* Every statement below is taken from kucaprirode.ba. */
const steps = [
  {
    n: "01",
    title: "Zrelo voće iz BiH",
    text: "Biramo zrelo i prvoklasno voće i povrće sa područja Bosne i Hercegovine. Plodove peremo čistom planinskom vodom.",
    img: "/nature/jabuke-grana.webp",
    alt: "Zrele jabuke na grani",
  },
  {
    n: "02",
    title: "Hladno cijeđenje",
    text: "Svježe plodove hladno presujemo i odvajamo celulozu, pa sok zadržava okus svježe ubranog voća.",
    img: "/brand/voce-traka.webp",
    alt: "Voće koje koristimo za sokove",
  },
  {
    n: "03",
    title: "Do 85 °C, odmah",
    text: "Odmah nakon presovanja sok pasterizujemo na temperaturi do 85 °C. Pasterizacija i staklena ambalaža čuvaju svježinu, bez upotrebe konzervansa.",
    img: "/nature/kupine.webp",
    alt: "Divlje bobice u prirodi",
  },
  {
    n: "04",
    title: "Staklo i ništa više",
    text: "Sok punimo u parom sterilisane staklene boce. Bez dodane vode, šećera, aroma, sladila, aditiva i konzervansa.",
    img: "/brand/pogon.webp",
    alt: "Pogon Kuće prirode u Tarčinu",
  },
];

const facts = [
  { big: "6", unit: "vrsta", text: "jabuka iz domaćih voćnjaka u jednom Premium soku od jabuke" },
  { big: "85", unit: "°C", text: "najviša temperatura pasterizacije hladno cijeđenih sokova" },
  { big: "0", unit: "konz.", text: "konzervansa u svim linijama sokova" },
  { big: "8", unit: "linija", text: "od Premium sokova do ADDA sirupa i ledenih čajeva" },
];

export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);

        // Headline: chars rise with a stagger, masked per line
        const split = SplitText.create(q("[data-split]"), { type: "lines,chars", mask: "lines" });
        gsap.from(split.chars, {
          yPercent: 120,
          rotate: 8,
          stagger: 0.022,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-split]")[0], start: "top 80%" },
        });

        // Masked image expands to full bleed while scrolling
        gsap.fromTo(
          q("[data-mask]"),
          { clipPath: "inset(14% 22% 14% 22% round 999px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: q("[data-mask-wrap]")[0], start: "top 85%", end: "center center", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          q("[data-mask] img"),
          { scale: 1.35 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-mask-wrap]")[0], start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.from(q("[data-mask-text]"), {
          yPercent: 100,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-mask-wrap]")[0], start: "center 70%" },
        });

        // Steps: line reveal + image parallax + reveal mask
        q("[data-step]").forEach((step) => {
          const s = SplitText.create(step.querySelector("[data-lines]"), { type: "lines", mask: "lines" });
          const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: "top 75%" } });
          tl.from(step.querySelector("[data-num]"), { yPercent: 100, duration: 1, ease: "expo.out" })
            .from(step.querySelector("[data-title]"), { yPercent: 100, duration: 1, ease: "expo.out" }, 0.08)
            .from(s.lines, { yPercent: 100, stagger: 0.08, duration: 0.9, ease: "expo.out" }, 0.18)
            .fromTo(step.querySelector("[data-reveal]"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "expo.inOut" }, 0);
          gsap.fromTo(
            step.querySelector("[data-reveal] img"),
            { yPercent: -12 },
            { yPercent: 12, ease: "none", scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        q("[data-draw]").forEach((p) => {
          gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, {
            strokeDashoffset: 0, ease: "none",
            scrollTrigger: { trigger: p.closest("svg"), start: "top 85%", end: "bottom 40%", scrub: 0.6 },
          });
        });

        // Facts count up
        q("[data-count]").forEach((el) => {
          const end = Number(el.textContent);
          const o = { v: 0 };
          gsap.to(o, {
            v: end,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => (el.textContent = String(Math.round(o.v))),
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });

        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="od-prirode" aria-labelledby="story-title" className="relative bg-paper">
      <div className="px-gutter pb-16 pt-28 md:pt-40">
        <p className="eyebrow mb-6 text-leaf">{t.story.eyebrow}</p>
        <h2 id="story-title" data-split className="display text-[clamp(52px,11vw,210px)]">
          {t.story.title[0]}
          <br />
          <span className="text-leaf">{t.story.title[1]}</span>
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="text-xl leading-snug md:col-span-5 md:col-start-7 md:text-2xl">
            Hladno cijeđeni sokovi dobijeni su hladnim presovanjem zrelog i prvoklasnog voća i povrća. Prilikom punjenja ne dodajemo vodu, šećer, arome, sladila, aditive ni konzervans.
          </p>
        </div>
      </div>

      {/* Full-bleed masked nature photo */}
      <div data-mask-wrap className="relative h-[90svh] min-h-[520px]">
        <div data-mask className="grain absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 0 0 0)" }}>
          <Image src="/nature/vocnjak-planine.webp" alt="Voćnjak u podnožju planina" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden px-gutter pb-10 md:pb-16">
          <p data-mask-text className="display-lc max-w-[18ch] text-[clamp(32px,5vw,84px)] text-paper">
            Voće sa područja Bosne i Hercegovine.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="px-gutter py-24 md:py-36">
        {steps.map((s, i) => (
          <article
            key={s.n}
            data-step
            className={`grid items-center gap-8 border-t border-ink/15 py-14 md:grid-cols-12 md:gap-10 md:py-20 ${i % 2 ? "" : ""}`}
          >
            <div className={`md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <div className="flex items-baseline gap-5">
                <span className="line-mask">
                  <span data-num className="condensed block text-[clamp(64px,9vw,150px)] text-leaf">
                    {s.n}
                  </span>
                </span>
                <span className="line-mask">
                  <h3 data-title className="display-lc block text-[clamp(28px,3.6vw,58px)]">
                    {s.title}
                  </h3>
                </span>
              </div>
              <p data-lines className="mt-6 max-w-[40ch] text-lg leading-snug text-ink/80 md:text-xl">
                {s.text}
              </p>
            </div>
            <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : "md:col-start-8"}`}>
              <div data-reveal className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
                <Image src={s.img} alt={s.alt} fill sizes="(max-width:768px) 100vw, 40vw" className="scale-110 object-cover" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Verified facts band */}
      <div className="relative overflow-hidden bg-leaf px-gutter py-20 text-paper md:py-28">
        <Doodle kind="sprig" strokeWidth={2} className="absolute -right-10 -top-10 w-[40vw] max-w-[460px] text-paper/30" />
        <div className="relative grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.text} className="border-t border-paper/30 pt-5">
              <p className="condensed flex items-baseline gap-2 text-[clamp(72px,9vw,150px)]">
                <span data-count>{f.big}</span>
                <span className="text-[0.3em] opacity-80">{f.unit}</span>
              </p>
              <p className="mt-3 max-w-[24ch] text-[15px] leading-snug opacity-85">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
