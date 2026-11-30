"use client";

import Link from "next/link";
import { useRef } from "react";
import { lines, type Line } from "@/data/products";
import { getDictionary } from "@/i18n/dictionaries";
import { gsap, useGSAP } from "@/lib/gsap";
import { Packshot } from "@/components/ui/Packshot";
import { Blob } from "@/components/ui/FruitArt";

const t = getDictionary("bs");

function heroShots(line: Line) {
  return line.hero.map((slug) => line.products.find((p) => p.slug === slug)!).filter(Boolean);
}

function Panel({ line, index }: { line: Line; index: number }) {
  const shots = heroShots(line);
  const dark = ["car-prirode", "horeca"].includes(line.slug);
  return (
    <article
      data-panel
      className="relative flex h-[78svh] min-h-[540px] w-[86vw] shrink-0 overflow-hidden md:h-[100svh] md:w-[78vw] lg:w-[66vw]"
      style={{ backgroundColor: line.bg, color: line.ink }}
    >
      <div data-pblob className="absolute -right-[10%] top-[8%] w-[70%] opacity-90">
        <Blob variant={index} color={line.accent} className="w-full" />
      </div>

      <div className="relative z-30 flex w-full flex-col justify-between p-6 pt-24 md:p-12 md:pt-32">
        <div className="flex items-start justify-between gap-6">
          <span className="condensed text-[clamp(40px,5vw,80px)] opacity-90">0{index + 1}</span>
          <span className="eyebrow mt-3 text-right">
            {line.volume} · {line.products.length} {t.collection.products}
          </span>
        </div>

        <div className="max-w-[min(520px,92%)]">
          <p className="eyebrow mb-3 opacity-70">{line.short}</p>
          <h3 className="display text-[clamp(44px,7.2vw,124px)]">{line.name}</h3>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-snug opacity-85 md:text-[17px]">{line.tagline}</p>
          <Link
            href={`/proizvodi/${line.slug}`}
            className={`group mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
              dark ? "bg-paper text-ink hover:bg-gold" : "bg-ink text-paper hover:bg-brand"
            }`}
          >
            {t.collection.open}
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute right-[4%] top-[18%] z-20 flex h-[30%] items-end justify-end md:right-[6%] md:top-[16%] md:h-[44%]">
        {shots.map((p, k) => (
          <div
            key={p.slug}
            data-shot={k}
            className={`h-full ${k === 1 ? "z-20" : "z-10"} ${k === 0 ? "-mr-[12%] h-[78%] -rotate-6" : ""} ${k === 2 ? "-ml-[12%] h-[70%] rotate-6" : ""}`}
          >
            <Packshot src={p.image} alt={`${line.name} — ${p.name}`} sizes="(max-width:768px) 30vw, 18vw" className="drop-shadow-[0_24px_30px_rgba(0,0,0,.25)]" />
          </div>
        ))}
      </div>
    </article>
  );
}

export function Collection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Per-panel parallax driven by the horizontal motion
        gsap.utils.toArray<HTMLElement>("[data-panel]", el).forEach((panel) => {
          const shots = panel.querySelectorAll("[data-shot]");
          gsap.fromTo(
            shots,
            { xPercent: (i) => 30 + i * 12, rotation: (i) => (i - 1) * 14 },
            {
              xPercent: (i) => -6 - i * 4,
              rotation: (i) => (i - 1) * 4,
              ease: "none",
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
          gsap.fromTo(
            panel.querySelector("[data-pblob]"),
            { rotation: -30, scale: 0.7 },
            {
              rotation: 30,
              scale: 1.1,
              ease: "none",
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        // Intro title: letters slide while panel 0 is visible
        gsap.from("[data-ctitle] [data-w]", {
          yPercent: 110,
          stagger: 0.08,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });

      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="kolekcija" className="relative overflow-hidden bg-cream">
      <div ref={track} className="snap-row flex w-full overflow-x-auto md:w-max md:overflow-visible">
        <div className="flex h-[78svh] min-h-[540px] w-[86vw] shrink-0 flex-col justify-end p-6 pb-10 md:h-[100svh] md:w-[56vw] md:p-12 md:pb-16">
          <p className="eyebrow mb-5">{t.collection.eyebrow}</p>
          <h2 id="kolekcija" data-ctitle className="display text-[clamp(48px,7vw,132px)]">
            {t.collection.title.split(" ").map((w, i) => (
              <span key={i} className="line-mask mr-[0.25em] inline-block">
                <span data-w className="inline-block">
                  {w}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-[38ch] text-lg leading-snug text-ink/80">
            Od hladno cijeđenih Premium sokova do ADDA sirupa i ledenih čajeva sa steviom — svaka linija ima svoj karakter.
          </p>
          <p className="eyebrow mt-10 hidden items-center gap-3 md:flex">
            Skrolaj <span aria-hidden>→</span>
          </p>
        </div>
        {lines.map((l, i) => (
          <Panel key={l.slug} line={l} index={i} />
        ))}
      </div>
    </section>
  );
}
