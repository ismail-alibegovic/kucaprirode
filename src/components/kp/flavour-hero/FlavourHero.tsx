"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FruitPiece } from "./FruitPiece";
import { BOTTLE, COVER, FLAVOURS, FRAME, LAYERS, MOTION, SHADOWS, SLOTS, WORD, type LayerName } from "./flavours";

const u = (n: number) => `calc(${n} * var(--u))`;
const MOBILE = "(max-width: 820px), (max-aspect-ratio: 1/1)";
const REDUCED = "(prefers-reduced-motion: reduce)";

const smooth = (k: number) => k * k * (3 - 2 * k);
function cover(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  for (let i = 1; i < COVER.length; i++) {
    const [t1, c1] = COVER[i];
    if (t <= t1) {
      const [t0, c0] = COVER[i - 1];
      return c0 + (c1 - c0) * smooth((t - t0) / (t1 - t0));
    }
  }
  return 1;
}
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutQuad = (k: number) => 1 - (1 - k) * (1 - k);

/** Seeded random so the bob timings are the same on server and client. */
function bobTiming(i: number) {
  const r = (n: number) => {
    const x = Math.sin(n * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  };
  return { duration: 3.2 + r(i) * 1.8, delay: -r(i + 101) * 4 };
}

/** Removes the pre-intro state after 3 s even if hydration never happens. */
const FAILSAFE = `(function(s){if(!s)return;setTimeout(function(){s.removeAttribute("data-intro")},3000)})(document.currentScript&&document.currentScript.parentNode)`;

/**
 * Flavour slider hero: one flat pastel colour per flavour, a giant word behind
 * the bottle and fruit pieces floating at different depths. Changing flavour
 * wipes the current slide off from its right edge while its content drifts
 * left, and the next flavour's layers slide in from the right with parallax.
 */
export function FlavourHero() {
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  // Mutable animation state, kept out of React so a change never re-renders mid-wipe.
  const st = useRef({ cur: 0, busy: false, last: -Infinity, inView: true, frameW: FRAME.w as number, reduced: false });

  const slides = () => [...(root.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? [])];
  const layersOf = (slide: HTMLElement) =>
    Object.fromEntries(LAYERS.map((n) => [n, slide.querySelector<HTMLElement>(`[data-layer="${n}"]`)!])) as Record<LayerName, HTMLElement>;

  const moveBar = useCallback((i: number) => {
    const btn = tabs.current?.querySelectorAll<HTMLButtonElement>("button")[i];
    const b = bar.current;
    if (!btn || !b) return;
    b.style.width = `${btn.offsetWidth}px`;
    b.style.transform = `translateX(${btn.offsetLeft}px)`;
  }, []);

  /** Scale unit, frame offset and every word's size and position. */
  const layout = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const mobile = window.matchMedia(MOBILE).matches;
    const unit = mobile ? Math.min(W / 640, (H - 300) / 620) : Math.min(W / FRAME.w, H / FRAME.h);
    el.style.setProperty("--u", `${unit}px`);
    el.style.setProperty("--fy", mobile ? `${28 * unit - 69}px` : "0px");
    el.style.setProperty("--n", mobile ? "1px" : `${Math.min(1.3, Math.max(0.5, unit))}px`);
    st.current.frameW = FRAME.w * unit;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    if (!words.length) return;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    const family = getComputedStyle(words[0]).fontFamily;
    ctx.font = `800 100px ${family}`;
    const cap = ctx.measureText("H").actualBoundingBoxAscent / 100;
    const visible = mobile ? Math.min(FRAME.w, W / unit) * WORD.mobileFit : null;

    words.forEach((w) => {
      const text = w.textContent ?? "";
      const m = ctx.measureText(text);
      const ink100 = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 100;
      const gaps = Math.max(0, [...text].length - 1);
      const inkAt = (size: number, ls: number) => size * (ink100 + ls * gaps);
      let size: number = WORD.maxSize;
      let ls = 0.005;
      const limit = visible ?? WORD.wide;
      if (inkAt(size, ls) > limit) {
        ls = -0.035;
        size = Math.min(WORD.maxSize, (visible ?? WORD.fit) / (ink100 + ls * gaps));
      }
      const asc = m.fontBoundingBoxAscent / 100;
      const desc = m.fontBoundingBoxDescent / 100;
      const baseline = WORD.capCentre + (cap * size) / 2;
      const top = baseline - (size + (asc - desc) * size) / 2;
      w.style.fontSize = u(size);
      w.style.letterSpacing = `${ls}em`;
      w.style.top = u(top);
    });
    moveBar(st.current.cur);
  }, [moveBar]);

  const show = useCallback(
    (i: number) => {
      slides().forEach((s, j) => {
        s.toggleAttribute("data-current", j === i);
        s.style.visibility = j === i ? "visible" : "hidden";
        s.style.zIndex = j === i ? "2" : "0";
        s.style.clipPath = "";
        Object.values(layersOf(s)).forEach((l) => (l.style.transform = ""));
      });
      st.current.cur = i;
    },
    [],
  );

  const go = useCallback(
    (target: number, dir: 1 | -1) => {
      const s = st.current;
      if (s.busy || target === s.cur) return;
      const all = slides();
      const A = all[s.cur];
      const B = all[target];
      if (!A || !B) return;
      setActive(target);
      moveBar(target);
      if (s.reduced) {
        show(target);
        return;
      }
      s.busy = true;
      B.style.visibility = "visible";
      B.style.zIndex = "1";
      A.style.zIndex = "2";
      const la = layersOf(A);
      const lb = layersOf(B);
      const W = s.frameW;
      const start = performance.now();
      const frame = (now: number) => {
        const t = (now - start) / MOTION.change;
        const c = cover(t);
        A.style.clipPath = dir > 0 ? `inset(0 ${c * 100}% 0 0)` : `inset(0 0 0 ${c * 100}%)`;
        const drift = -dir * c * MOTION.drift * W;
        const k = easeOutQuad(clamp01((t - 0.5) / 0.42));
        for (const n of LAYERS) {
          la[n].style.transform = `translate3d(${drift}px,0,0)`;
          lb[n].style.transform = `translate3d(${dir * (1 - k) * MOTION.parallax[n] * W}px,0,0)`;
        }
        if (t < 1 || k < 1) requestAnimationFrame(frame);
        else {
          show(target);
          s.busy = false;
        }
      };
      requestAnimationFrame(frame);
    },
    [moveBar, show],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const n = FLAVOURS.length;
      go((st.current.cur + dir + n) % n, dir);
    },
    [go],
  );
  const touched = () => (st.current.last = performance.now());

  // Layout before paint, and again whenever the box or fonts change.
  useLayoutEffect(() => {
    st.current.reduced = window.matchMedia(REDUCED).matches;
    layout();
    const ro = new ResizeObserver(layout);
    if (root.current) ro.observe(root.current);
    return () => ro.disconnect();
  }, [layout]);

  // Opening sequence once fonts are ready.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      layout();
      el.removeAttribute("data-intro");
      if (st.current.reduced) return;
      const first = el.querySelector<HTMLElement>("[data-slide][data-current]");
      if (first) {
        const ls = layersOf(first);
        for (const n of LAYERS) {
          ls[n].animate([{ transform: `translate3d(${MOTION.parallax[n] * st.current.frameW}px,0,0)` }, { transform: "translate3d(0,0,0)" }], {
            duration: MOTION.intro,
            easing: MOTION.introEase,
          });
        }
      }
      el.querySelectorAll<HTMLElement>("[data-rise]").forEach((r) => {
        r.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], {
          duration: 1000,
          delay: Number(r.dataset.rise),
          easing: MOTION.introEase,
          fill: "backwards",
        });
      });
    });
    return () => {
      cancelled = true;
    };
  }, [layout]);

  // Autoplay, only while the hero is on screen and nobody has touched it for 6 s.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (st.current.inView = e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    const id = window.setInterval(() => {
      const s = st.current;
      if (document.visibilityState !== "visible" || !s.inView) return;
      if (performance.now() - s.last < MOTION.pauseAfterInput) return;
      step(1);
    }, MOTION.autoplay);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [step]);

  // Arrow keys while the hero is on screen; swipe and drag over the stage.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!st.current.inView || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      touched();
      step(e.key === "ArrowRight" ? 1 : -1);
    };
    let start: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      start = { x: e.clientX, y: e.clientY };
    };
    const up = (e: PointerEvent) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) > MOTION.swipe && Math.abs(dx) > Math.abs(dy)) {
        touched();
        step(dx < 0 ? 1 : -1);
      }
    };
    window.addEventListener("keydown", onKey);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [step]);

  const current = FLAVOURS[active];

  return (
    <section
      ref={root}
      data-intro=""
      suppressHydrationWarning
      aria-labelledby="hero-title"
      aria-roledescription="karusel"
      className="fh"
      style={{ backgroundColor: FLAVOURS[0].bg }}
    >
      <noscript>
        <style>{`.fh[data-intro] [data-layer],.fh[data-intro] [data-rise]{visibility:visible!important;opacity:1!important}`}</style>
      </noscript>
      <div className="fh-stage">
        {FLAVOURS.map((f, i) => (
          <div
            key={f.key}
            data-slide
            data-current={i === 0 ? "" : undefined}
            aria-hidden={i !== active}
            className="fh-slide"
            style={{ backgroundColor: f.bg, visibility: i === 0 ? "visible" : "hidden", zIndex: i === 0 ? 2 : 0 }}
          >
            <div className="fh-frame">
              <div data-layer="word" className="fh-layer">
                <span data-word className="fh-word">
                  {f.name}
                </span>
              </div>
              <div data-layer="shadow" className="fh-layer">
                {SHADOWS.map(([cx, cy, w, h], j) => (
                  <span key={j} className="fh-shadow" style={{ left: u(cx - w / 2), top: u(cy - h / 2), width: u(w), height: u(h) }} />
                ))}
              </div>
              <div data-layer="bottle" className="fh-layer">
                <div className="fh-bottle" style={{ left: u(BOTTLE.x), top: u(BOTTLE.y), width: u(BOTTLE.h * BOTTLE.ratio), height: u(BOTTLE.h) }}>
                  <Image src={f.img} alt={f.alt} fill preload={i === 0} loading={i === 0 ? "eager" : "lazy"} sizes="(max-width: 820px) 40vw, 300px" className="object-contain" />
                </div>
              </div>
              {(["fruit", "corner"] as const).map((layer) => (
                <div key={layer} data-layer={layer} className="fh-layer">
                  {SLOTS.map((slot, j) => {
                    if (slot.layer !== layer) return null;
                    const [kind, rot, mirror] = f.pieces[j];
                    const bob = bobTiming(i * 10 + j);
                    return (
                      <div
                        key={j}
                        className={layer === "corner" ? "fh-piece fh-piece--blur" : "fh-piece"}
                        style={{ left: u(slot.x), top: u(slot.y), width: u(slot.w), height: u(slot.w), transform: mirror ? "scaleX(-1)" : undefined }}
                      >
                        <div
                          className="fh-bob"
                          style={{ ["--rot" as string]: `${rot}deg`, animationDuration: `${bob.duration.toFixed(2)}s`, animationDelay: `${bob.delay.toFixed(2)}s` }}
                        >
                          <FruitPiece kind={kind} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="fh-ui">
        <div className="fh-info" data-rise="250">
          <h1 id="hero-title" className="fh-eyebrow">
            Hladno cijeđeni sokovi od zrelog voća
          </h1>
          <div key={current.key} className="fh-copy">
            <p className="fh-title">{current.title}</p>
            <p className="fh-line">
              {current.line} <span className="whitespace-nowrap">Staklena flašica 200 ml.</span>
            </p>
          </div>
          <div className="fh-links">
            <Link href={current.href} className="fh-cta">
              Pogledaj okus <span aria-hidden>→</span>
            </Link>
            <Link href="/proizvodi" className="fh-all">
              Svi proizvodi
            </Link>
          </div>
        </div>
        <div className="fh-tabs-wrap" data-rise="330">
          <div ref={tabs} className="fh-tabs" role="group" aria-label="Okusi">
            {FLAVOURS.map((f, i) => (
              <button
                key={f.key}
                type="button"
                aria-current={i === active}
                onClick={() => {
                  touched();
                  go(i, i > st.current.cur ? 1 : -1);
                }}
              >
                {f.name}
              </button>
            ))}
            <span ref={bar} aria-hidden className="fh-bar" />
          </div>
        </div>
        <button type="button" className="fh-arrow fh-arrow--prev" aria-label="Prethodni okus" data-rise="490" onClick={() => {
            touched();
            step(-1);
          }}>
          <svg viewBox="0 0 28 28" aria-hidden>
            <path d="M24 14H4M12 6l-8 8 8 8" />
          </svg>
        </button>
        <button type="button" className="fh-arrow fh-arrow--next" aria-label="Sljedeći okus" data-rise="650" onClick={() => {
            touched();
            step(1);
          }}>
          <svg viewBox="0 0 28 28" aria-hidden>
            <path d="M4 14h20M16 6l8 8-8 8" />
          </svg>
        </button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: FAILSAFE }} />
    </section>
  );
}
