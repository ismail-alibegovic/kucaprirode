/**
 * Motion parameters for the flavour story.
 *
 * The story is ONE scrubbed GSAP timeline measured in abstract units. The
 * section is `100svh + STORY.units × --u` tall (see Story.tsx) and a sticky
 * stage inside it plays the timeline from the first to the last pixel of that
 * extra height — no pinning, no scroll hijacking.
 */
export const STORY = {
  /** Total timeline length. */
  units: 5.2,
  /** Scroll length of one unit, in svh. Shorter on narrow screens. */
  vhPerUnit: { wide: 68, narrow: 50 },
  /** Start of each hand-over (scene 1→2, 2→3, 3→final) and its length. */
  swaps: [0.4, 1.9, 3.4] as const,
  swapLength: 1.1,
  /** Resting lean of the bottle in each scene (deg); it leans towards its copy. */
  tilt: [-4, 4, -4] as const,
  /** Horizontal travel of the bottle on wide screens, % of the stage width from centre. */
  dx: 22,
  bg: ["#F1E3F5", "#FFD9D4", "#FFF4C2", "#F0E6D9"] as const,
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
