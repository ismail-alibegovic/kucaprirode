"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/motion/config";
import type { Line } from "@/data/products";
import { getLines } from "@/data/catalog";
import { useLang } from "@/i18n/useLang";
import { sizeOf } from "@/data/imageSizes";
import { lineTheme } from "@/lib/lineTheme";

function shots(line: Line) {
  return line.hero.map((s) => line.products.find((p) => p.slug === s)).filter(Boolean) as Line["products"];
}

/**
 * All eight lines from the catalogue as one ruled index (the reference's spec
 * lists, scaled up): number, wide caps name, one line of copy, pack size, and
 * the line's own bottles. Rows slide in one after another; on hover the row
 * takes the line's colour and the bottles rise.
 */
export function LinesIndex() {
  const root = useRef<HTMLElement>(null);
  const { lang, t, r } = useLang();
  const lines = getLines(lang);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.from("[data-row]", {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-rows]", start: "top 80%" },
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="linije" aria-labelledby="linije-title" className="kp-section bg-white">
      <div className="kp-container">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="linije-title" className="kp-section-title kp-section-title--xl md:col-span-8">
            <span className="block">{t("Osam", "Eight")}</span>
            <span className="block">{t("linija", "lines")}</span>
          </h2>
          <p className="kp-small max-w-[30ch] md:col-span-3 md:col-start-10">
            {t("Sokovi, sirupi i ledeni čajevi iz Tarčina: u staklu, PET ambalaži i pakovanjima za ugostiteljstvo.", "Juices, syrups and iced teas from Tarčin: in glass, in PET bottles and in packs for hospitality.")}
          </p>
        </div>
        <ul data-rows className="mt-12 border-t border-ink md:mt-20">
          {lines.map((l, i) => {
            const t = lineTheme(l);
            return (
              <li key={l.slug} data-row className="border-b border-ink">
                <Link
                  href={r.line(l.slug)}
                  className="kp-line-row group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 py-5 md:grid-cols-12 md:gap-x-6 md:py-6"
                  style={{ "--row": t.surface } as React.CSSProperties}
                >
                  <span className="kp-small tabular-nums md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="kp-line-name md:col-span-4">{l.name}</span>
                  <span className="kp-small max-w-[38ch] max-md:col-span-2 max-md:col-start-2 max-md:row-start-2 md:col-span-4">
                    {l.short} · {l.volume}
                  </span>
                  <span aria-hidden className="relative flex h-[64px] items-end justify-end gap-0.5 md:col-span-3 md:h-[96px]">
                    {shots(l).map((p, k) => {
                      const [w, h] = sizeOf(p.image);
                      return (
                        <Image
                          key={p.slug}
                          src={p.image}
                          alt=""
                          width={w}
                          height={h}
                          sizes="60px"
                          className="h-full w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2"
                          style={{ transitionDelay: `${k * 40}ms` }}
                        />
                      );
                    })}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
