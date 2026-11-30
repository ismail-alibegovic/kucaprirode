import type { CSSProperties } from "react";
import type { Fruit } from "@/data/products";

/* Original vector illustration set: flat organic blobs + hand-drawn line
   doodles. All line paths use pathLength=1 so they can be "drawn" with
   stroke-dashoffset from GSAP. */

const BLOBS = [
  "M421 72c74 38 122 119 117 205-5 87-62 168-140 205-79 37-178 30-249-19C78 414 33 330 42 247c9-84 70-163 149-196 79-34 156-17 230 21Z",
  "M383 61c89 22 157 104 154 196-2 92-74 190-170 227-96 37-213 13-271-60C38 351 39 238 91 160 143 82 294 39 383 61Z",
  "M452 136c49 77 38 186-22 262-61 76-171 118-266 92S-3 371 43 271c46-99 9-162 79-217 70-56 281 5 330 82Z",
  "M315 46c97 10 197 75 214 168 17 92-49 211-149 253-100 43-234 9-291-76-57-86-38-224 32-292 70-68 97-63 194-53Z",
];

export function Blob({
  variant = 0,
  color,
  className,
  style,
}: {
  variant?: number;
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 580 540" className={className} style={style} aria-hidden>
      <path d={BLOBS[variant % BLOBS.length]} fill={color} />
    </svg>
  );
}

type DoodleKind = "leaf" | "drops" | "flower" | "swirl" | "seeds" | "rays" | "sprig";

const DOODLES: Record<DoodleKind, string[]> = {
  leaf: [
    "M20 150C40 80 95 30 170 18c-8 70-55 128-150 132Z",
    "M20 150C70 110 110 70 150 35",
    "M78 106c-4-20-2-38 8-52M110 78c14-4 28-4 40 2",
  ],
  drops: [
    "M40 20c10 22 22 36 22 52a22 22 0 0 1-44 0c0-16 12-30 22-52Z",
    "M120 70c8 18 18 29 18 42a18 18 0 0 1-36 0c0-13 10-24 18-42Z",
    "M70 120c7 15 15 25 15 36a15 15 0 0 1-30 0c0-11 8-21 15-36Z",
  ],
  flower: [
    "M90 90c-8-40 6-70 18-72 14-2 18 40-18 72Z",
    "M90 90c40-12 70 0 72 12 2 14-40 20-72-12Z",
    "M90 90c10 40-2 70-14 72-14 2-20-40 14-72Z",
    "M90 90c-40 12-70 2-72-10-2-14 40-22 72 10Z",
  ],
  swirl: [
    "M20 120c20-60 60-90 90-80 30 10 30 60 0 70-26 9-40-20-20-36",
    "M120 30c30 10 50 40 46 70",
  ],
  seeds: [
    "M30 40c6 6 6 16 0 22-6-6-6-16 0-22Z",
    "M80 20c6 6 6 16 0 22-6-6-6-16 0-22Z",
    "M130 50c6 6 6 16 0 22-6-6-6-16 0-22Z",
    "M55 95c6 6 6 16 0 22-6-6-6-16 0-22Z",
    "M110 120c6 6 6 16 0 22-6-6-6-16 0-22Z",
  ],
  rays: ["M90 20v30", "M140 40l-20 22", "M160 90h-30", "M40 40l20 22", "M20 90h30"],
  sprig: [
    "M30 170C60 120 90 70 150 20",
    "M70 110c-30-6-46-26-44-50 26 4 42 22 44 50Z",
    "M104 70c4-30 24-48 50-48-2 28-22 46-50 48Z",
    "M58 134c22-20 48-24 70-12-20 22-46 24-70 12Z",
  ],
};

export function Doodle({
  kind,
  className,
  style,
  strokeWidth = 3,
}: {
  kind: DoodleKind;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 180 180" className={className} style={style} aria-hidden fill="none">
      {DOODLES[kind].map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          data-draw
        />
      ))}
    </svg>
  );
}

/** Flat fruit shapes (solid colour + optional line details). */
export function FruitShape({
  fruit,
  color,
  className,
  style,
}: {
  fruit: Fruit;
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  const line = "rgba(27,20,16,.85)";
  switch (fruit) {
    case "apple":
    case "pear":
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <path
            d={
              fruit === "pear"
                ? "M100 40c18 0 24 22 30 44 8 28 40 40 34 72-5 28-38 36-64 36s-60-8-64-36c-5-32 26-44 34-72 6-22 12-44 30-44Z"
                : "M100 58c22-18 70-16 78 30 8 48-26 98-56 98-10 0-14-6-22-6s-12 6-22 6c-30 0-64-50-56-98 8-46 56-48 78-30Z"
            }
            fill={color}
          />
          <path d="M100 58c0-18 4-30 12-40" stroke={line} strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M112 30c14-14 34-14 46-8-10 16-30 20-46 8Z" fill="#5d8f2c" />
        </svg>
      );
    case "strawberry":
    case "raspberry":
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <path d="M40 70c20-24 100-24 120 0 18 22-18 102-60 112-42-10-78-90-60-112Z" fill={color} />
          {[
            [70, 90],
            [100, 86],
            [130, 90],
            [84, 116],
            [116, 116],
            [100, 144],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="3.5" ry="6" fill="#fff6" />
          ))}
          <path d="M60 62c14-2 26 4 40-14 14 18 26 12 40 14-10 10-26 14-40 10-14 4-30 0-40-10Z" fill="#4f8a2b" />
        </svg>
      );
    case "berries":
    case "cherry":
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <circle cx="78" cy="122" r="42" fill={color} />
          <circle cx="134" cy="136" r="34" fill={color} opacity=".85" />
          <circle cx="118" cy="82" r="28" fill={color} opacity=".7" />
          <path d="M78 80c6-30 24-52 50-62M134 102c-2-30 0-56-6-84" stroke={line} strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="64" cy="108" r="7" fill="#fff5" />
        </svg>
      );
    case "orange":
    case "lemon":
    case "peach":
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <circle cx="100" cy="100" r="82" fill={color} />
          <circle cx="100" cy="100" r="66" fill="#fff" opacity=".35" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <path
                key={i}
                d={`M100 100L${100 + Math.cos(a) * 64} ${100 + Math.sin(a) * 64}`}
                stroke={color}
                strokeWidth="6"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="100" cy="100" r="8" fill={color} />
        </svg>
      );
    case "mango":
    case "banana":
    case "vanilla":
    case "pineapple":
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <path d="M44 128c-14-50 22-104 76-104 40 0 60 34 52 78-10 56-70 86-104 70-12-6-20-24-24-44Z" fill={color} />
          <path d="M82 54c-18 14-28 36-26 60" stroke="#fff8" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M150 34c10-10 22-14 34-12-4 12-16 20-34 12Z" fill="#4f8a2b" />
        </svg>
      );
    case "carrot":
    case "beet":
    case "ginger":
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <path d="M60 60c30-20 80-10 90 20 6 18-30 60-110 104 20-60 20-100 20-124Z" fill={color} />
          <path d="M140 60c10-20 24-34 40-38M134 52c0-20 6-36 18-46" stroke="#4f8a2b" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
          <path d="M30 170C50 80 110 30 180 20c-6 80-60 146-150 150Z" fill={color} />
          <path d="M30 170C80 120 130 70 170 30" stroke="#fff8" strokeWidth="5" fill="none" />
        </svg>
      );
  }
}

export function doodleFor(fruit: Fruit): DoodleKind {
  switch (fruit) {
    case "strawberry":
    case "raspberry":
      return "seeds";
    case "berries":
    case "cherry":
      return "flower";
    case "orange":
    case "lemon":
    case "peach":
      return "rays";
    case "mango":
    case "banana":
    case "pineapple":
    case "vanilla":
      return "swirl";
    case "apple":
    case "pear":
      return "leaf";
    default:
      return "sprig";
  }
}
