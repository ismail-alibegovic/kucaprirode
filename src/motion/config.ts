/**
 * Motion parameters for the flavour story (Story.tsx).
 *
 * ONE scrubbed GSAP timeline measured in abstract units. The section is
 * `100svh + units × --u` tall and a sticky stage inside it plays the timeline
 * from its first to its last pixel — no pinning, no snapping, no time-based
 * playback, so the scene is always a pure function of the scroll position.
 *
 * Rhythm: every flavour gets a HOLD (fully composed, readable, only a slight
 * drift) followed by a short TRANSITION. All layers of a transition share ONE
 * swap instant (`swapAt`): the bottle photo is exchanged there (no cross-fade,
 * so two labels never overlap), the next background opens from behind the
 * bottle, and the next name / fruit / copy enter right after it.
 */
export const STORY = {
  /** Readable hold per scene (units). */
  hold: 1.1,
  /** Closing composition hold (units). */
  finalHold: 1.2,
  /** Length of one flavour → flavour transition (units). */
  transition: 0.85,
  /** Position of the swap inside a transition (0–1). */
  swapAt: 0.5,
  /** Scroll length of one unit, in svh. */
  vhPerUnit: { wide: 76, narrow: 66 },
  /** Resting lean of the bottle per scene (deg); alternates like the reference. */
  tilt: { wide: [-16, 15, -15] as const, narrow: [-9, 8, -8] as const },
  /** Vertical centre of the bottle (and origin of the background wipe), % of the stage height. */
  cy: { wide: 54, narrow: 44 },
  /** Length of the label turn around the swap (units). */
  turn: 0.3,
  /** Bottle lift / scale at the swap (gives the swing its arc). */
  swing: { lift: -5, scale: 0.94 },
  /** Durations inside a transition (units). Outgoing layers must be gone by the swap (swapAt × transition). */
  out: { name: 0.3, nameStagger: 0.014, copy: 0.28, lines: 0.26 },
  in: { name: 0.32, nameStagger: 0.022, copy: 0.26, lines: 0.28 },
  bg: ["#F1E3F5", "#FFD9D4", "#FFF4C2", "#F0E6D9"] as const,
};

/** Letter columns after the story (Wordmark.tsx): the word assembles while the columns travel. */
export const WORDMARK = {
  /** Extra scroll length of the section, in svh (on top of one screen). */
  scroll: 170,
  /** Start offset per column, in strip items; columns alternate direction. */
  travel: [3.2, 2.4, 3.7, 2.8, 3.4, 2.2, 3.0] as const,
  /** Share of the timeline the finished word stays still (relative to the travel of 1). */
  hold: 0.3,
};

export const EASE = {
  inOut: "power2.inOut",
  out: "power2.out",
  css: "cubic-bezier(.25,.1,.25,1)",
};

export const HERO_INTRO = {
  bottleRise: 28,
  duration: 0.9,
  stagger: 0.12,
};

export const MEDIA = {
  /** Side-by-side compositions (copy beside the bottle). */
  wide: "(min-width: 1024px)",
  /** Stacked compositions for tablets and phones. */
  narrow: "(max-width: 1023px)",
  motion: "(prefers-reduced-motion: no-preference)",
};
