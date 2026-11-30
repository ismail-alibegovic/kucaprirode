"use client";

import { useRef } from "react";
import { getProduct, lines } from "@/data/products";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Packshot } from "@/components/ui/Packshot";

const pick = (l: string, s: string) => getProduct(l, s)!.product;
const rowA = [pick("premium", "mango"), pick("domace", "cvekla"), pick("premium", "naranca")];
const rowB = [pick("ledeni-caj", "malina"), pick("premium", "jabuka"), pick("detox", "detox-3"), pick("premium", "aronija-borovnica-ribizla")];
const rowC = [pick("pet-premium", "jagoda"), pick("car-prirode", "imunitet"), pick("horeca", "visnja")];

function Row({ word, shots, dir }: { word: string[]; shots: { image: string; name: string }[]; dir: 1 | -1 }) {
  return (
    <div data-row data-dir={dir} className="flex w-max items-center gap-[2vw] whitespace-nowrap">
      {word.map((chunk, i) => (
        <div key={i} className="flex items-center gap-[2vw]">
          <span className="display text-[clamp(80px,17vw,300px)] leading-none">{chunk}</span>
          {shots[i % shots.length] && (
            <span data-spin className="inline-block h-[clamp(120px,22vw,380px)]">
              <Packshot src={shots[i % shots.length].image} alt={shots[i % shots.length].name} sizes="20vw" className="drop-shadow-[0_24px_30px_rgba(0,0,0,.35)]" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function Finale() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
          defaults: { ease: "none" },
        });
        q("[data-row]").forEach((row) => {
          const dir = Number((row as HTMLElement).dataset.dir);
          tl.fromTo(row, { xPercent: dir > 0 ? -28 : 4 }, { xPercent: dir > 0 ? 4 : -28 }, 0);
        });
        q("[data-spin]").forEach((el, i) => {
          tl.fromTo(el, { rotation: i % 2 ? 24 : -24, yPercent: 14 }, { rotation: i % 2 ? -14 : 14, yPercent: -10 }, 0);
        });
        gsap.from(q("[data-cta] > *"), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-cta]")[0], start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  const total = lines.reduce((n, l) => n + l.products.length, 0);

  return (
    <section ref={root} aria-labelledby="finale-title" className="relative overflow-hidden bg-brand py-24 text-paper md:py-32">
      <h2 id="finale-title" className="sr-only">
        Probaj prirodu
      </h2>
      <div aria-hidden className="flex flex-col gap-[1vw]">
        <Row word={["Probaj", "Probaj", "Probaj"]} shots={rowA} dir={1} />
        <Row word={["prirodu.", "prirodu.", "prirodu."]} shots={rowB} dir={-1} />
        <Row word={["Svaki dan.", "Svaki dan.", "Svaki dan."]} shots={rowC} dir={1} />
      </div>
      <div data-cta className="relative z-10 mt-16 flex flex-col items-center gap-6 px-gutter text-center md:mt-24">
        <p className="max-w-[40ch] text-xl leading-snug md:text-2xl">
          {total} proizvoda u osam linija — od staklene flaše od 200 ml do sirupa od 1 litra.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <MagneticButton href="/proizvodi" variant="light">
            Svi proizvodi
          </MagneticButton>
          <MagneticButton href="/kontakt" variant="outline">
            Poslovna saradnja
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
