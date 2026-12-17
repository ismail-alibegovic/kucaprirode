"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA, STORY, WORDMARK } from "@/motion/config";
import { useLang } from "@/i18n/useLang";

const BOTTLES = ["aronija", "jagoda", "ananas", "visnja"] as const;

/** Items of one column strip: letter, bottle, letter, … — letters sit on even indices. */
const ITEMS = 17;
const TARGET = 8; // the letter that lands in the middle row and spells the word

/**
 * Letter columns — after the reference's KMBCH columns.
 *
 * One tall column per letter of PRIRODA, each a strip of the letter repeated
 * with a bottle between the repeats. While the section scrolls through its
 * sticky stage the columns travel at different speeds in opposite directions
 * and settle so that one letter of each column stands on the same line: the
 * word assembles from the movement. The background fades from the end of the
 * flavour story into the white of the next section.
 */
export function Wordmark() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();
  const word = t("Priroda", "Nature");
  const WORD = word.toUpperCase().split("");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const q = gsap.utils.selector(root);
        const stage = q("[data-wm-stage]")[0] as HTMLElement;
        const strips = q("[data-strip]") as HTMLElement[];
        const item = () => strips[0].offsetHeight / ITEMS;
        /** y that puts item `k` of a strip in the middle of the stage. */
        const centre = (k: number) => stage.offsetHeight / 2 - (k + 0.5) * item();

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
        });
        strips.forEach((el, i) => {
          const dir = i % 2 ? 1 : -1;
          const travel = WORDMARK.travel[i % WORDMARK.travel.length];
          tl.fromTo(
            el,
            { y: () => centre(TARGET) + dir * travel * item() },
            { y: () => centre(TARGET), duration: 1, ease: "power2.out" },
            0,
          );
        });
        tl.fromTo(root.current, { backgroundColor: STORY.bg[3] }, { backgroundColor: "#ffffff", duration: 0.8 }, 0.2);
        tl.to({}, { duration: WORDMARK.hold }, 1);
      });
    },
    { scope: root },
  );

  const style = { height: `calc(100svh + ${WORDMARK.scroll}svh)`, backgroundColor: "#ffffff" } as CSSProperties;

  return (
    <section ref={root} aria-label={word} className="kp-wordmark relative motion-reduce:!h-auto" style={style}>
      <div data-wm-stage className="kp-wm-stage sticky top-0 h-[100svh] overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
        <h2 className="sr-only">{word}</h2>
        <div aria-hidden className="kp-container relative flex h-full gap-[1.4vw] motion-reduce:h-auto">
          {WORD.map((letter, i) => (
            <div key={i} className="kp-wm-col relative h-full min-w-0 flex-1 motion-reduce:h-auto">
              <div data-strip className="kp-wm-strip absolute inset-x-0 top-0 motion-reduce:static">
                {Array.from({ length: ITEMS }, (_, k) =>
                  k % 2 === 0 ? (
                    <div key={k} className={`kp-wm-item kp-wm-letter ${k === TARGET ? "" : "motion-reduce:hidden"}`}>
                      <span>{letter}</span>
                    </div>
                  ) : (
                    <div key={k} className="kp-wm-item motion-reduce:hidden">
                      <span className="kp-bottle-shadow relative block h-[88%]" style={{ aspectRatio: "420 / 1040" }}>
                        <Image src={`/kp/glass-${BOTTLES[(i + k) % BOTTLES.length]}.webp`} alt="" fill sizes="(max-width: 1023px) 12vw, 120px" className="object-contain" />
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
