"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { featuredFlavors } from "@/data/products";
import { getDictionary } from "@/i18n/dictionaries";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { Packshot } from "@/components/ui/Packshot";
import { Blob, Doodle, FruitShape, doodleFor } from "@/components/ui/FruitArt";

const t = getDictionary("bs");
const F = featuredFlavors;
const REST = [-9, 8, -7, 10, -8];
/* Desktop composition rhythm (mirrors the reference's alternating layouts). */
const LAYOUT = [
  { word: "lg:top-[14%] lg:justify-center lg:text-[15.5vw]", desc: "lg:top-[56%] lg:left-[var(--gutter)]", specs: "lg:right-[var(--gutter)] lg:bottom-[12%]" },
  { word: "lg:top-[46%] lg:justify-end lg:pr-[5vw] lg:text-[12.5vw]", desc: "lg:top-[20%] lg:left-auto lg:right-[var(--gutter)]", specs: "lg:left-[var(--gutter)] lg:right-auto lg:bottom-[14%]" },
  { word: "lg:top-[13%] lg:justify-start lg:pl-[var(--gutter)] lg:text-[13vw]", desc: "lg:top-[58%] lg:left-[var(--gutter)]", specs: "lg:right-[var(--gutter)] lg:bottom-[12%]" },
];

/**
 * Pinned scroll sequence. One master timeline, scrubbed by ScrollTrigger.
 * Per transition (k → k+1):
 *   bg colour → word chars out/in → bottle turns away (rotateY + tilt) and
 *   the next one turns in → blob swaps → fruit pops → copy swaps.
 */
export function FlavorScene() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        const stage = q("[data-stage]")[0] as HTMLElement;
        const words = q("[data-word]");
        const bottles = q("[data-bottle]");
        const blobs = q("[data-fblob]");
        const fruits = q("[data-ffruit]");
        const doodles = q("[data-fdoodle]");
        const descs = q("[data-desc]");
        const specs = q("[data-specs]");
        const chars = (i: number) => words[i].querySelectorAll("[data-c]");
        const drawn = (i: number) => doodles[i].querySelectorAll("[data-draw]");

        // Initial state: only flavour 0 is visible
        F.forEach((_, i) => {
          if (i === 0) return;
          gsap.set(chars(i), { yPercent: 135 });
          gsap.set(bottles[i], { autoAlpha: 0, rotationY: -90, rotation: 28, yPercent: 18, scale: 0.85 });
          gsap.set(blobs[i], { scale: 0, rotation: -60 });
          gsap.set(fruits[i], { scale: 0, rotation: -120 });
          gsap.set(drawn(i), { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.set([descs[i], specs[i]], { autoAlpha: 0, y: 40 });
        });
        gsap.set(bottles, { transformPerspective: 1200 });
        gsap.set(bottles[0], { rotation: REST[0] });
        gsap.set(drawn(0), { strokeDasharray: 1, strokeDashoffset: 0 });
        gsap.set(stage, { backgroundColor: F[0].tint });

        // Entrance of flavour 0 while the section scrolls into place.
        // It animates dedicated wrapper layers ([data-ce], [data-be], child
        // svgs, [data-de]) so it never fights the master timeline, which owns
        // the inner elements — large scroll jumps stay consistent.
        const inner = (el: Element) => el.firstElementChild!;
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top top", scrub: 0.6 },
            defaults: { ease: "none" },
          })
          .from(words[0].querySelectorAll("[data-ce]"), { yPercent: 135, stagger: 0.04 }, 0)
          .from(q("[data-be]")[0], { yPercent: 40, rotation: 30, scale: 0.8 }, 0)
          .from(inner(blobs[0]), { scale: 0.2, rotation: -50 }, 0)
          .from(inner(fruits[0]), { scale: 0, rotation: -90 }, 0.2)
          .from(inner(doodles[0]), { scale: 0.4, autoAlpha: 0 }, 0.3)
          .from([descs[0].querySelector("[data-de]"), specs[0].querySelector("[data-de]")], { autoAlpha: 0, y: 40 }, 0.4);

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * (F.length - 1) * 1.15 + window.innerHeight * 0.6}`,
            pin: stage,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(F.length - 1, Math.round(self.progress * (F.length - 1)));
              if (idx !== activeRef.current) {
                activeRef.current = idx;
                setActive(idx);
              }
              gsap.set(q("[data-progress]"), { scaleX: self.progress });
            },
          },
        });

        tl.to({}, { duration: 0.35 }); // hold on first flavour
        for (let k = 0; k < F.length - 1; k++) {
          const n = k + 1;
          const at = tl.duration();
          tl.to(stage, { backgroundColor: F[n].tint, duration: 1, ease: "none" }, at)
            // outgoing
            .to(chars(k), { yPercent: -135, stagger: 0.025, duration: 0.5, ease: "power3.in" }, at)
            .to(bottles[k], { rotationY: 90, rotation: REST[k] - 26, yPercent: -16, scale: 0.86, duration: 0.6, ease: "power2.in" }, at)
            .set(bottles[k], { autoAlpha: 0 }, at + 0.6)
            .to(blobs[k], { scale: 0, rotation: 70, duration: 0.55, ease: "power2.in" }, at)
            .to(fruits[k], { scale: 0, rotation: 140, yPercent: -60, duration: 0.5, ease: "power2.in" }, at)
            .to(drawn(k), { strokeDashoffset: -1, duration: 0.45 }, at)
            .to([descs[k], specs[k]], { autoAlpha: 0, y: -40, duration: 0.4, stagger: 0.05 }, at)
            // incoming
            .set(bottles[n], { autoAlpha: 1 }, at + 0.55)
            .to(bottles[n], { rotationY: 0, rotation: REST[n], yPercent: 0, scale: 1, duration: 0.75, ease: "power3.out" }, at + 0.55)
            .to(chars(n), { yPercent: 0, stagger: 0.03, duration: 0.6, ease: "power3.out" }, at + 0.4)
            .to(blobs[n], { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.4)" }, at + 0.45)
            .to(fruits[n], { scale: 1, rotation: 0, yPercent: 0, duration: 0.7, ease: "back.out(1.8)" }, at + 0.65)
            .to(drawn(n), { strokeDashoffset: 0, duration: 0.6, stagger: 0.06 }, at + 0.7)
            .to([descs[n], specs[n]], { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" }, at + 0.7)
            .to({}, { duration: 0.35 });
        }
      });
    },
    { scope: root },
  );

  const current = F[active];

  return (
    <section ref={root} id="okusi" aria-label="Okusi" className="relative">
      {/* ——— Animated (motion-allowed) version ——— */}
      <div data-stage className="relative hidden h-[100svh] overflow-hidden motion-safe:block" style={{ backgroundColor: F[0].tint }}>
        <div className="absolute left-0 right-0 top-[calc(var(--header-h)+12px)] z-40 flex items-center justify-between px-gutter text-ink">
          <span className="eyebrow">{t.flavors.eyebrow}</span>
          <span className="condensed text-2xl tabular-nums" aria-live="polite">
            0{active + 1} <span className="opacity-40">/ 0{F.length}</span>
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-40 h-[3px] bg-ink/10">
          <div data-progress className="h-full origin-left scale-x-0 bg-ink" />
        </div>

        {F.map((f, i) => (
          <div key={f.slug} aria-hidden={i !== active} className="pointer-events-none absolute inset-0">
            {/* blob */}
            <div data-fblob className="absolute left-1/2 top-[52%] z-0 w-[78vw] -translate-x-1/2 -translate-y-1/2 md:w-[46vw] lg:w-[36vw]">
              <Blob variant={i} color={f.color} className="w-full opacity-90" />
            </div>
            {/* oversized name */}
            <h2
              data-word
              className={`display-lc absolute inset-x-0 top-[18%] z-10 flex justify-center whitespace-nowrap text-[clamp(60px,17vw,300px)] text-ink md:top-[16%] ${LAYOUT[i % 3].word}`}
            >
              {f.word.split("").map((c, k) => (
                <span key={k} className="line-mask inline-block pb-[0.08em]">
                  <span data-ce className="inline-block">
                    <span data-c className="inline-block">
                      {c}
                    </span>
                  </span>
                </span>
              ))}
            </h2>
            {/* bottle */}
            <div className="absolute left-1/2 top-[54%] z-20 h-[50svh] -translate-x-1/2 -translate-y-1/2 md:top-[56%] md:h-[70svh]">
              <div data-be className="h-full">
              <div data-bottle className="h-full will-change-transform">
                <Packshot src={f.image} alt={`Kuća prirode Premium ${f.name}`} sizes="(max-width:768px) 60vw, 34vw" className="drop-shadow-[0_40px_50px_rgba(0,0,0,.22)]" />
              </div>
              </div>
            </div>
            {/* fruit + doodle */}
            <div data-ffruit className="absolute right-[8%] top-[24%] z-30 w-[18vw] max-w-[180px] md:right-[26%] md:top-[30%] md:w-[9vw]">
              <FruitShape fruit={f.fruit} color={f.color} className="w-full" />
            </div>
            <div data-fdoodle className="absolute left-[10%] top-[60%] z-30 w-[20vw] max-w-[200px] text-ink md:left-[28%] md:top-[64%] md:w-[10vw]">
              <Doodle kind={doodleFor(f.fruit)} strokeWidth={3.2} className="w-full" />
            </div>
            {/* description (left) */}
            <p
              data-desc
              className={`absolute z-30 hidden max-w-[30ch] text-[17px] leading-snug text-ink lg:block ${LAYOUT[i % 3].desc}`}
            >
              <span data-de className="block">{f.description}</span>
            </p>
            {/* specs (right) */}
            <div data-specs className={`absolute bottom-6 left-0 right-0 z-30 px-[var(--gutter)] md:bottom-[12%] md:left-auto md:right-[var(--gutter)] md:w-[300px] md:px-0 ${LAYOUT[i % 3].specs}`}><div data-de>
              <p className="condensed text-[clamp(44px,5vw,72px)] text-ink">{f.volume}</p>
              <ul className="spec-list mt-3 text-[15px] leading-tight text-ink">
                <li>{f.kind}</li>
                {f.composition.slice(0, 2).map((c) => (
                  <li key={c} className="hidden md:block">
                    {c}
                  </li>
                ))}
                <li className="hidden md:block">{f.without?.includes("vode") ? "bez dodane vode i šećera" : "bez dodanog šećera"}</li>
              </ul></div>
            </div>
          </div>
        ))}

        <Link
          href={`/proizvodi/${current.lineSlug}/${current.slug}`}
          className="absolute bottom-8 left-gutter z-40 hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-brand md:inline-flex"
          style={{ left: "var(--gutter)" }}
        >
          {t.flavors.open}: {current.word} →
        </Link>
      </div>

      {/* ——— Reduced-motion version: static stacked panels ——— */}
      <div className="motion-safe:hidden">
        {F.map((f) => (
          <article key={f.slug} className="grid min-h-[80svh] items-center gap-8 px-gutter py-20 md:grid-cols-3" style={{ backgroundColor: f.tint }}>
            <div>
              <h2 className="display-lc text-[clamp(56px,10vw,160px)]">{f.word}</h2>
              <p className="mt-6 max-w-[34ch] text-lg">{f.description}</p>
            </div>
            <div className="mx-auto h-[60svh]">
              <Packshot src={f.image} alt={`Kuća prirode Premium ${f.name}`} />
            </div>
            <div>
              <p className="condensed text-6xl">{f.volume}</p>
              <ul className="spec-list mt-4">
                <li>{f.kind}</li>
                {f.composition.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <Link href={`/proizvodi/${f.lineSlug}/${f.slug}`} className="mt-6 inline-block font-semibold underline underline-offset-4">
                {t.flavors.open} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
