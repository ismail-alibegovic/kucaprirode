"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { company } from "@/data/products";
import { getDictionary } from "@/i18n/dictionaries";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";

const t = getDictionary("bs");

/* Channels exactly as stated on kucaprirode.ba */
const channels = [
  {
    k: "Tržni lanci",
    v: "U velikom broju tržnih lanaca širom Bosne i Hercegovine.",
    img: "/brand/asortiman.webp",
    href: "/proizvodi",
  },
  {
    k: "Apoteke",
    v: "Car prirode sokovi dostupni su u apotekama širom BiH.",
    img: "/products/car/imunitet.webp",
    href: "/proizvodi/car-prirode",
  },
  {
    k: "Ugostiteljstvo",
    v: "HoReCa Premium — sokovi od 200 ml za hotele, restorane i kafiće.",
    img: "/brand/naslovna-horeca.webp",
    href: "/proizvodi/horeca",
  },
  {
    k: "Izvoz",
    v: "Prisutni i na tržištima regiona, Evrope i Bliskog istoka.",
    img: "/brand/naslovna-premium.webp",
    href: "/gdje-kupiti",
  },
];

export function WhereToBuy({ standalone = false }: { standalone?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        gsap.from(q("[data-row]"), {
          yPercent: 60,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-rows]")[0], start: "top 80%" },
        });
        gsap.from(q("[data-wtitle] > span > span"), {
          yPercent: 110,
          stagger: 0.1,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-wtitle]")[0], start: "top 80%" },
        });
        // Marquee driven by time + scroll velocity
        const marquee = q("[data-marquee]")[0];
        const loop = gsap.to(marquee, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
              gsap.to(loop, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
            },
          },
        });
        return () => {
          loop.kill();
          st.kill();
        };
      });

      // Hover-follow image preview on desktop
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const pv = preview.current!;
        const xTo = gsap.quickTo(pv, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(pv, "y", { duration: 0.6, ease: "power3.out" });
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current);
        const imgs = gsap.utils.toArray<HTMLElement>("[data-pimg]", pv);
        const move = contextSafe!((e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
        });
        const handlers = rows.map((row, i) => {
          const enter = contextSafe!(() => {
            gsap.to(pv, { autoAlpha: 1, scale: 1, duration: 0.4 });
            imgs.forEach((img, k) => gsap.to(img, { autoAlpha: k === i ? 1 : 0, duration: 0.3 }));
          });
          const leave = contextSafe!(() => gsap.to(pv, { autoAlpha: 0, scale: 0.8, duration: 0.4 }));
          row.addEventListener("pointerenter", enter);
          row.addEventListener("pointerleave", leave);
          return () => {
            row.removeEventListener("pointerenter", enter);
            row.removeEventListener("pointerleave", leave);
          };
        });
        root.current!.addEventListener("pointermove", move);
        return () => {
          handlers.forEach((h) => h());
          root.current?.removeEventListener("pointermove", move);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="gdje-kupiti" aria-labelledby="where-title" className="relative overflow-hidden bg-gold text-ink">
      <div className={`px-gutter ${standalone ? "pt-40" : "pt-24 md:pt-36"}`}>
        <p className="eyebrow mb-6">{t.where.eyebrow}</p>
        <h2 id="where-title" data-wtitle className="display text-[clamp(48px,9vw,170px)]">
          {["Na policama", "širom BiH."].map((l) => (
            <span key={l} className="line-mask">
              <span className="block">{l}</span>
            </span>
          ))}
        </h2>
      </div>

      <ul data-rows className="mt-16 border-t border-ink/25 px-gutter md:mt-24">
        {channels.map((c, i) => (
          <li key={c.k} data-row className="border-b border-ink/25">
            <Link href={c.href} className="group grid grid-cols-12 items-baseline gap-4 py-7 md:py-10">
              <span className="condensed col-span-2 text-2xl opacity-60 md:col-span-1">0{i + 1}</span>
              <span className="display-lc col-span-10 text-[clamp(32px,5vw,84px)] transition-transform duration-500 group-hover:translate-x-4 md:col-span-6">
                {c.k}
              </span>
              <span className="col-span-12 text-lg leading-snug md:col-span-5">{c.v}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[260px] w-[220px] -translate-x-1/2 -translate-y-1/2 scale-75 overflow-hidden bg-paper opacity-0 md:block"
      >
        {channels.map((c) => (
          <Image key={c.k} data-pimg src={c.img} alt="" fill sizes="220px" className="object-contain p-3 opacity-0" />
        ))}
      </div>

      <div className="overflow-hidden border-b border-ink/25 py-6" aria-label="Tržišta">
        <div data-marquee className="flex w-max gap-10 whitespace-nowrap">
          {[...company.markets, ...company.markets].map((m, i) => (
            <span key={i} className="display-lc flex items-center gap-10 text-[clamp(28px,3.4vw,56px)]">
              {m}
              <span aria-hidden className="inline-block h-3 w-3 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-10 px-gutter py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <p className="display-lc text-[clamp(30px,3.8vw,60px)]">Želite naše sokove u svom objektu?</p>
          <p className="mt-5 max-w-[46ch] text-lg leading-snug">
            Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam mail i naš komercijalista će Vas posjetiti.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 md:col-span-5 md:items-end md:justify-end">
          <MagneticButton href={`mailto:${company.email}?subject=Upit%20za%20distribuciju`}>Pošaljite upit</MagneticButton>
          <MagneticButton href={company.phoneHref} variant="outline">
            {company.phone}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
