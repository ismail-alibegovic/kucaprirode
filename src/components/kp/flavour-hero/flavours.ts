import type { PieceKind } from "./FruitPiece";

/**
 * Flavour slider hero — data. All positions are in the 1440 × 900 design frame.
 * Bottles are the HoReCa Premium 200 ml glass cut-outs (420 × 1040, transparent).
 */
export const FRAME = { w: 1440, h: 900 } as const;

/** Bottle box, same for every flavour (cut-outs share one ratio). */
export const BOTTLE = { x: 599, y: 116, h: 604, ratio: 420 / 1040 } as const;

/** Cap line of the giant word, and the widest the word may run. */
export const WORD = { capCentre: 392, maxSize: 445, wide: 1330, fit: 1400, mobileFit: 0.92 } as const;

/** Soft floor shadows: centre x, centre y, width, height. */
export const SHADOWS = [
  [372, 640, 160, 22],
  [720, 722, 300, 30],
  [1282, 618, 150, 22],
  [1003, 734, 140, 20],
] as const;

/** Seven slots per slide: five sharp pieces (fruit layer), two blurred (corner layer). */
export const SLOTS = [
  { x: 395, y: 168, w: 112, layer: "fruit" },
  { x: 938, y: 214, w: 122, layer: "fruit" },
  { x: 300, y: 440, w: 142, layer: "fruit" },
  { x: 1214, y: 428, w: 134, layer: "fruit" },
  { x: 946, y: 560, w: 118, layer: "fruit" },
  { x: -70, y: 236, w: 240, layer: "corner" },
  { x: 1268, y: 128, w: 204, layer: "corner" },
] as const;

export type Flavour = {
  key: string;
  name: string;
  bg: string;
  img: string;
  href: string;
  alt: string;
  /** Full name and one line on what is in the bottle (from the product data). */
  title: string;
  line: string;
  /** One entry per slot: piece, base rotation, mirrored. */
  pieces: readonly (readonly [PieceKind, number, boolean])[];
};

export const FLAVOURS: readonly Flavour[] = [
  {
    key: "aronija",
    name: "Aronija",
    bg: "#C9B6E0",
    img: "/kp/glass-aronija.webp",
    title: "Aronija, borovnica i crna ribizla",
    line: "52 % bobičastog voća, uz sok jabuke i grožđa.",
    href: "/proizvodi/horeca/aronija-borovnica-ribizla",
    alt: "Kuća prirode Premium 200 ml — Aronija, borovnica, crna ribizla",
    pieces: [
      ["aronija-berry", 0, false],
      ["aronija-cluster", 12, false],
      ["aronija-cluster", -10, true],
      ["leaf", 24, false],
      ["aronija-berry", 18, false],
      ["aronija-cluster", 0, false],
      ["aronija-berry", 0, false],
    ],
  },
  {
    key: "jagoda",
    name: "Jagoda",
    bg: "#F4B4C2",
    img: "/kp/glass-jagoda.webp",
    title: "Jagoda",
    line: "55 % mljevene jagode, uz cijeđeni sok grožđa i jabuke.",
    href: "/proizvodi/horeca/jagoda",
    alt: "Kuća prirode Premium 200 ml — Jagoda",
    pieces: [
      ["jagoda-whole", -12, false],
      ["jagoda-half", 18, false],
      ["jagoda-whole", 14, false],
      ["jagoda-half", -16, true],
      ["leaf", -30, true],
      ["jagoda-half", 0, false],
      ["jagoda-whole", 20, false],
    ],
  },
  {
    key: "ananas",
    name: "Ananas",
    bg: "#F3DA8A",
    img: "/kp/glass-ananas.webp",
    title: "Ananas",
    line: "100 % ananas: kaša i sok, ništa drugo.",
    href: "/proizvodi/horeca/ananas",
    alt: "Kuća prirode Premium 200 ml — Ananas",
    pieces: [
      ["ananas-chunk", -10, false],
      ["ananas-ring", 0, false],
      ["ananas-ring", 0, false],
      ["ananas-chunk", 22, true],
      ["leaf", 12, false],
      ["ananas-ring", 0, false],
      ["ananas-chunk", 16, false],
    ],
  },
  {
    key: "visnja",
    name: "Višnja",
    bg: "#E39AA0",
    img: "/kp/glass-visnja.webp",
    title: "Višnja",
    line: "65 % višnje dvije sorte, uz sok crnog grožđa i slatke jabuke.",
    href: "/proizvodi/horeca/visnja",
    alt: "Kuća prirode Premium 200 ml — Višnja",
    pieces: [
      ["visnja-single", -8, false],
      ["visnja-pair", 10, false],
      ["visnja-pair", -12, true],
      ["visnja-single", 16, true],
      ["leaf", 28, false],
      ["visnja-pair", 0, false],
      ["visnja-single", 20, false],
    ],
  },
];

/** Measured coverage of the outgoing slide over a 970 ms change: t → c. */
export const COVER: readonly (readonly [number, number])[] = [
  [0, 0], [0.031, 0.006], [0.134, 0.012], [0.206, 0.023], [0.278, 0.047], [0.34, 0.07],
  [0.412, 0.105], [0.485, 0.158], [0.546, 0.246], [0.583, 0.55], [0.62, 0.825], [0.69, 0.9],
  [0.79, 0.94], [0.85, 0.956], [0.93, 0.975], [1, 1],
];

export const MOTION = {
  change: 970,
  drift: 0.14,
  /** How far each layer of the incoming slide travels (× frame width). */
  parallax: { word: 0.4, shadow: 0.3, bottle: 0.15, fruit: 0.55, corner: 0.75 },
  autoplay: 6000,
  pauseAfterInput: 6000,
  intro: 900,
  introEase: "cubic-bezier(0.22, 0.8, 0.3, 1)",
  swipe: 45,
} as const;

export const LAYERS = ["word", "shadow", "bottle", "fruit", "corner"] as const;
export type LayerName = (typeof LAYERS)[number];
