/**
 * Centralised motion parameters.
 * Scroll positions use the reference's IX2 progress scale "p" (0–100 %) where
 * 1 % = P_VH viewport heights of scrolling (measured on kmbch.webflow.io:
 * 1 % ≈ 150 px at 1440×900). See docs/reference-motion-specification.md.
 */
export const P_VH = 100 / 6; // 16.67 vh of scroll per 1 % of progress

/** p at which the storytelling stage starts (stage top sits 0.25 vh below the viewport top). */
export const STAGE_START_OFFSET_VH = 25;

/** Total progress implemented in Phase 2 (hero → flavour 1 → flavour 2, settled). */
export const STAGE_P_TOTAL = 28;

export const EASE = {
  ixEase: "power1.inOut", // CSS `ease`-like for time tweens
  ixEaseOut: "power1.out", // IX2 easeOut between keyframe pairs
  css: "cubic-bezier(.25,.1,.25,1)",
};

/** Hero load sequence (ms) — reference `a-18`. */
export const HERO_INTRO = {
  lineOffsetX: 40,
  lineDuration: 700,
  lineStagger: 100,
  ctaDelay: 600,
  ctaDuration: 700,
  maxPhotoWait: 1200,
};

/** Flavour scene keyframes in p (reference `a-7`). */
export const STAGE = {
  enter: { from: 0, to: 3, groupY: 60, artScale: 0.95 },
  out1: { from: 6, to: 12, groupY: -40, artScale: 0.95 },
  bg: { from: 12, to: 20 },
  in2: { from: 12, to: 20, groupY: 40 },
  art2: { from: 16, to: 20, artScale: 0.95 },
  tilt: { from: 2, mid: 12, to: 24, start: 24, end: -22, startMobile: 16, endMobile: -15 },
  refill: { from: 11, to: 15, edge: 3 }, // % of bottle height used as soft liquid line
};

export const MEDIA = {
  desktop: "(min-width: 992px)",
  tablet: "(min-width: 768px) and (max-width: 991px)",
  mobile: "(max-width: 767px)",
  motion: "(prefers-reduced-motion: no-preference)",
};
