/**
 * Centralised motion parameters.
 * Scroll positions use the reference's IX2 progress scale "p" (0–100 %) where
 * 1 % = P_VH viewport heights of scrolling (measured on kmbch.webflow.io:
 * 1 % ≈ 150 px at 1440×900). See docs/reference-motion-specification.md.
 */
export const P_VH = 100 / 6; // 16.67 vh of scroll per 1 % of progress

/** p at which the storytelling stage starts (stage top sits 0.25 vh below the viewport top). */
export const STAGE_START_OFFSET_VH = 25;

/** Full storytelling stage = reference a-7 range (p 0–100 ≈ 1667 vh of scroll). */
export const STAGE_P_TOTAL = 100;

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

/**
 * Storytelling keyframes in p (reference `a-7 Scroll First NEW`).
 * Each flavour group: in (opacity 0→1, y +40→0), hold, out (opacity →0, y →−40).
 * Fruit art: scale .95↔1 with opacity. Bottle: one anchored glass bottle.
 */
export const STAGE = {
  groupY: { enter: 60, in: 40, out: -40 },
  artScale: 0.95,
  flavours: [
    { in: [0, 3], art: [0, 3], out: [6, 12] },
    { in: [12, 20], art: [16, 20], out: [24, 28] },
    { in: [28, 36], art: [34, 36], out: [40, 43] },
  ],
  bg: [
    { at: [12, 20], to: 1 },
    { at: [28, 36], to: 2 },
    { at: [50, 68], to: "#FFFFFF" },
    { at: [77, 92], to: "#F0E6D9" },
  ],
  /** tilt keyframes [p, deg] — desktop; mobile uses ×0.7 */
  tilt: [
    [2, 24],
    [12, 0],
    [24, -22],
    [30, 0],
  ] as [number, number][],
  /** refills at the near-upright moments while copy is invisible */
  refills: [
    [11, 15],
    [27, 31],
  ] as [number, number][],
  refillEdge: 3,
  bottleShift: { at: [26, 36], xPercent: 45, xPercentMobile: 12 },
  bottleOut: [40, 43] as [number, number],
  letters: { in: [30, 68], stagger: 0.5, end: [92, 100], spread: 45 },
  set: { rise: [66, 74], copy: [92, 100] },
};

export const MEDIA = {
  desktop: "(min-width: 992px)",
  tablet: "(min-width: 768px) and (max-width: 991px)",
  mobile: "(max-width: 767px)",
  motion: "(prefers-reduced-motion: no-preference)",
};
