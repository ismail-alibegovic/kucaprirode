"use client";

import { useRef } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { getProduct } from "@/data/products";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/components/layout/Preloader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Packshot } from "@/components/ui/Packshot";
import { Blob, Doodle, FruitShape } from "@/components/ui/FruitArt";

const t = getDictionary("bs");
const center = getProduct("premium", "jagoda")!.product;
const left = getProduct("premium", "aronija-borovnica-ribizla")!.product;
const right = getProduct("premium", "jabuka")!.product;

const fruits = [
  { fruit: "strawberry" as const, color: "#E2484A", cls: "left-[70%] top-[30%] w-[8vw] md:left-[52%] md:top-[10%] min-w-[64px]", depth: 1.4, rot: -18 },
  { fruit: "berries" as const, color: "#5B2E7E", cls: "left-[30%] bottom-[10%] w-[8vw] min-w-[60px]", depth: 0.8, rot: 12 },
  { fruit: "apple" as const, color: "#8DBB3F", cls: "right-[6%] top-[36%] w-[7vw] min-w-[54px] md:top-[18%]", depth: 1.8, rot: 16 },
  { fruit: "strawberry" as const, color: "#F06A5E", cls: "right-[20%] bottom-[6%] w-[5vw] min-w-[40px]", depth: 2.2, rot: 28 },
  { fruit: "orange" as const, color: "#F29A38", cls: "left-[58%] bottom-[2%] w-[6vw] min-w-[44px] hidden md:block", depth: 1.1, rot: 0 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        // Initial states (before intro)
        gsap.set(q("[data-line]"), { yPercent: 115, rotate: 4 });
        gsap.set(q("[data-blob]"), { scale: 0, rotate: -40 });
        gsap.set(q("[data-bottle='center'] [data-intro]"), { yPercent: 60, rotate: 14, scale: 0.75, autoAlpha: 0 });
        gsap.set(q("[data-bottle='left'] [data-intro]"), { xPercent: -160, rotate: -40, autoAlpha: 0 });
        gsap.set(q("[data-bottle='right'] [data-intro]"), { xPercent: 180, rotate: 40, autoAlpha: 0 });
        gsap.set(q("[data-fruit] [data-intro]"), { scale: 0, rotate: -90 });
        gsap.set(q("[data-fade]"), { y: 30, autoAlpha: 0 });
        gsap.set(q("[data-draw]"), { strokeDasharray: 1, strokeDashoffset: 1 });

        const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        intro
          .to(q("[data-blob]"), { scale: 1, rotate: 0, duration: 1.6, stagger: 0.1 }, 0)
          .to(q("[data-line]"), { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12 }, 0.1)
          .to(q("[data-bottle='center'] [data-intro]"), { yPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1.7 }, 0.25)
          .to(q("[data-bottle='left'] [data-intro]"), { xPercent: 0, rotate: 0, autoAlpha: 1, duration: 1.6 }, 0.45)
          .to(q("[data-bottle='right'] [data-intro]"), { xPercent: 0, rotate: 0, autoAlpha: 1, duration: 1.6 }, 0.5)
          .to(q("[data-fruit] [data-intro]"), { scale: 1, rotate: 0, duration: 1.2, stagger: 0.07, ease: "back.out(1.7)" }, 0.75)
          .to(q("[data-draw]"), { strokeDashoffset: 0, duration: 1.2, stagger: 0.05, ease: "power2.inOut" }, 0.9)
          .to(q("[data-fade]"), { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.9);

        const off = onIntroDone(() => intro.play());

        // Continuous floating
        q("[data-float]").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? 14 : -16,
            rotate: i % 2 ? 1.6 : -1.8,
            duration: 2.6 + (i % 3) * 0.7,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });

        // Scroll-controlled rotation & translation
        const st = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8 },
          defaults: { ease: "none" },
        });
        st.to(q("[data-bottle='center'] [data-scroll]"), { yPercent: 38, rotate: -22, scale: 1.08 }, 0)
          .to(q("[data-bottle='left'] [data-scroll]"), { xPercent: -70, yPercent: 20, rotate: -34 }, 0)
          .to(q("[data-bottle='right'] [data-scroll]"), { xPercent: 80, yPercent: -10, rotate: 30 }, 0)
          .to(q("[data-headline]"), { yPercent: -30, autoAlpha: 0.2 }, 0)
          .to(q("[data-blob] svg"), { scale: 1.35, rotate: 25 }, 0);
        q("[data-fruit] [data-scroll]").forEach((el) => {
          const d = Number((el as HTMLElement).dataset.depth || 1);
          st.to(el, { yPercent: -120 * d, rotate: 90 * d }, 0);
        });

        return () => off();
      });

      // Cursor depth parallax (desktop pointer only)
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth-layer]", root.current);
        const setters = layers.map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" }),
          d: Number(el.dataset.depthLayer || 1),
        }));
        const move = contextSafe!((e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          setters.forEach((s) => {
            s.x(nx * 36 * s.d);
            s.y(ny * 26 * s.d);
          });
        });
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#F4D8CB]">
      {/* Background composition */}
      <div aria-hidden className="absolute inset-0">
        <div data-blob data-depth-layer="0.4" className="absolute left-[44%] top-[6%] w-[62vw] max-w-[980px] md:left-[40%] md:w-[52vw]">
          <Blob variant={1} color="#EFB8A6" className="w-full" />
        </div>
        <div data-blob data-depth-layer="0.7" className="absolute bottom-[-12%] left-[64%] w-[40vw] max-w-[620px]">
          <Blob variant={2} color="#F6C65B" className="w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-[#EBC3B3] md:h-[22%]" />
      </div>

      {/* Headline */}
      <div data-headline className="relative z-10 flex h-full flex-col justify-between px-gutter pb-8 pt-[calc(var(--header-h)+5vh)] md:pb-10 lg:justify-center lg:pt-0">
        <h1 id="hero-title" className="display text-[clamp(52px,9.3vw,176px)] text-ink">
          {t.hero.title.map((line, i) => (
            <span key={line} className="line-mask">
              <span data-line className={`block origin-bottom-left ${i === 2 ? "text-brand" : ""}`}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div className="relative z-40 mt-6 flex max-w-[520px] flex-col gap-5 lg:mt-12">
          <p data-fade className="max-w-[34ch] text-[17px] leading-snug text-ink/80 md:text-lg">
            {t.hero.lead}
          </p>
          <div data-fade className="flex flex-wrap gap-3">
            <MagneticButton href="/proizvodi">{t.hero.primary}</MagneticButton>
            <MagneticButton href="/gdje-kupiti" variant="outline">
              {t.hero.secondary}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottles: back-left (behind text), centre & right (in front) */}
      <div data-bottle="left" className="pointer-events-none absolute bottom-[33%] left-[10%] z-0 h-[30svh] md:bottom-[18%] md:h-[58svh] md:left-[38%] lg:left-[47%]">
        <div data-scroll className="h-full">
          <div data-intro className="h-full">
            <div data-depth-layer="0.6" className="h-full">
              <div data-float className="h-full -rotate-[10deg] blur-[0.4px] brightness-95">
                <Packshot src={left.image} alt={`Kuća prirode Premium ${left.name}`} sizes="30vw" priority />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-bottle="center" className="pointer-events-none absolute bottom-[29%] left-[36%] z-20 h-[40svh] md:bottom-[8%] md:left-[52%] md:h-[74svh] lg:left-[61%]">
        <div data-scroll className="h-full">
          <div data-intro className="h-full">
            <div data-depth-layer="1.1" className="h-full">
              <div data-float className="h-full rotate-[4deg] drop-shadow-[0_40px_40px_rgba(90,20,10,.25)]">
                <Packshot src={center.image} alt={`Kuća prirode Premium ${center.name}`} sizes="(max-width:768px) 50vw, 36vw" priority />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-bottle="right" className="pointer-events-none absolute bottom-[14%] right-[-6%] z-30 hidden h-[50svh] sm:block md:right-[2%] md:h-[60svh]">
        <div data-scroll className="h-full">
          <div data-intro className="h-full">
            <div data-depth-layer="1.6" className="h-full">
              <div data-float className="h-full rotate-[11deg] drop-shadow-[0_30px_30px_rgba(90,20,10,.2)]">
                <Packshot src={right.image} alt={`Kuća prirode Premium ${right.name}`} sizes="28vw" priority />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating fruit + doodles */}
      {fruits.map((f, i) => (
        <div key={i} data-fruit aria-hidden className={`pointer-events-none absolute z-30 ${f.cls}`}>
          <div data-scroll data-depth={f.depth}>
            <div data-intro>
              <div data-depth-layer={f.depth}>
                <div data-float style={{ rotate: `${f.rot}deg` }}>
                  <FruitShape fruit={f.fruit} color={f.color} className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      <Doodle kind="sprig" className="pointer-events-none absolute left-[40%] top-[20%] z-0 hidden w-[9vw] text-ink/70 lg:block" />
      <Doodle kind="drops" className="pointer-events-none absolute right-[30%] top-[14%] z-30 w-[6vw] min-w-[44px] text-ink/70" />

      <div data-fade className="absolute bottom-6 right-gutter z-40 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] md:flex" style={{ right: "var(--gutter)" }}>
        <span className="block h-10 w-px origin-top animate-pulse bg-ink" />
        {t.hero.scroll}
      </div>
    </section>
  );
}
