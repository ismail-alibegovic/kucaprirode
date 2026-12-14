import Image from "next/image";
import type { CSSProperties } from "react";
import SCENES from "./scenes.json";

/** Visible glass length / photo height, and visible glass width / visible length (glass-*.webp are 420 × 1040). */
const VIS = 1002 / 1040;
const VIS_W = 282 / 1002;

export type BottleKey = "aronija" | "jagoda" | "ananas" | "visnja";

type Bottle = { k: string; x: number; y: number; l: number; r: number; z: number; shadow: string };
type Plinth = { x: number; w: number; top: number; bottom: number; depth: number; z: number };
export type Scene = {
  aspect: number[];
  bg?: string;
  wall?: string[];
  floor?: string[];
  horizon?: number;
  plinth?: string[] | null;
  plinths?: Plinth[];
  bottles: Bottle[];
};

export const SCENE = SCENES as unknown as Record<"hero" | "flatlay" | "flatlayDetail" | "row" | "leaning", Scene>;

const NAMES: Record<string, string> = {
  aronija: "Aronija, borovnica i crna ribizla",
  jagoda: "Jagoda",
  ananas: "Ananas",
  visnja: "Višnja",
};
const NAMES_EN: Record<string, string> = {
  aronija: "Aronia, blueberry and blackcurrant",
  jagoda: "Strawberry",
  ananas: "Pineapple",
  visnja: "Sour cherry",
};

const pct = (v: number) => `${v}%`;

/**
 * A staged product scene built from the glass bottle cut-outs: wall and floor
 * (or one flat colour for a flat lay), plinths, contact shadows. Positions come
 * from scenes.json in stage percentages, so a scene keeps its composition at any size.
 *
 * `bleed` extends the floor sideways and down past the stage, for the hero,
 * where the wall is the section background.
 * `rise` marks plinths and bottles for the hero's staggered entrance.
 */
export function StagedScene({
  scene,
  label,
  sizes,
  priority = false,
  bleed = false,
  rise = false,
  english = false,
  className = "",
  style,
}: {
  scene: Scene;
  /** Alt text in English. */
  english?: boolean;
  label?: string;
  sizes: string;
  priority?: boolean;
  bleed?: boolean;
  rise?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const [ax, ay] = scene.aspect;
  /** a length given in % of stage height, as % of stage width */
  const hw = (v: number) => (v * ay) / ax;
  const flat = !!scene.bg;
  const order = [
    ...(scene.plinths ?? []).map((p) => ({ kind: "p" as const, p, z: p.z })),
    ...scene.bottles.map((b, i) => ({ kind: "b" as const, b, i, z: b.z })),
  ];
  let riseIndex = 0;

  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`relative ${bleed ? "" : "overflow-hidden"} ${className}`}
      style={{
        aspectRatio: `${ax} / ${ay}`,
        background: flat
          ? scene.bg
          : bleed
            ? undefined
            : `linear-gradient(${scene.wall![0]}, ${scene.wall![1]}) top / 100% ${scene.horizon}% no-repeat`,
        ...style,
      }}
    >
      {!flat && (
        <div
          aria-hidden
          className="absolute"
          style={{
            top: pct(scene.horizon!),
            bottom: bleed ? "-40%" : 0,
            left: bleed ? "-100vw" : 0,
            right: bleed ? "-100vw" : 0,
            background: `linear-gradient(${scene.floor![0]}, ${scene.floor![1]})`,
            boxShadow: `0 -18px 36px -18px ${scene.floor![0]}`,
          }}
        />
      )}

      {order.map((item) => {
        if (item.kind === "p") {
          const p = item.p;
          const [topC, frontC] = scene.plinth ?? ["#DED0F7", "#C8B3EE"];
          return (
            <div
              key={`p${p.x}`}
              aria-hidden
              data-backdrop={rise ? "" : undefined}
              className="absolute"
              style={{ left: pct(p.x), width: pct(p.w), top: pct(p.top - p.depth), height: pct(p.bottom - p.top + p.depth), zIndex: p.z }}
            >
              <div className="absolute inset-x-0 top-0" style={{ height: `${(p.depth / (p.bottom - p.top + p.depth)) * 100}%`, background: topC }} />
              <div
                className="absolute inset-x-0 bottom-0"
                style={{
                  top: `${(p.depth / (p.bottom - p.top + p.depth)) * 100}%`,
                  background: `linear-gradient(90deg, ${frontC}, color-mix(in srgb, ${frontC} 88%, #6f4c9a))`,
                  boxShadow: "22px 14px 34px rgba(80, 50, 110, 0.2)",
                }}
              />
            </div>
          );
        }

        const b = item.b;
        const rad = (b.r * Math.PI) / 180;
        const thick = b.l * VIS_W;
        const imgH = b.l / VIS;
        const delay = rise ? { transitionDelay: `${riseIndex++ * 0.12}s` } : undefined;
        const stand = b.shadow === "stand";
        const lie = b.shadow === "lie";
        const base = stand ? b.y + (b.l / 2) * Math.cos(rad) : b.y + thick / 2;
        return (
          <div key={`b${item.i}`} className="absolute inset-0" style={{ zIndex: b.z, pointerEvents: "none" }}>
            <div data-rise={rise ? "" : undefined} className="absolute inset-0" style={delay}>
              {(stand || lie) && (
                <div
                  aria-hidden
                  className="absolute"
                  style={{
                    left: pct(b.x - hw(stand ? thick * 0.95 : b.l * 0.52)),
                    width: pct(hw(stand ? thick * 1.9 : b.l * 1.04)),
                    top: pct(base - (stand ? b.l * 0.028 : thick * 0.2)),
                    height: pct(stand ? b.l * 0.05 : thick * 0.36),
                    background: "radial-gradient(closest-side, rgba(60, 28, 48, 0.42), rgba(60, 28, 48, 0))",
                  }}
                />
              )}
              <div
                className="absolute"
                style={{
                  left: pct(b.x),
                  top: pct(b.y),
                  height: pct(imgH),
                  aspectRatio: "420 / 1040",
                  transform: `translate(-50%, -50%) rotate(${b.r}deg)`,
                  filter: flat ? "drop-shadow(12px 18px 14px rgba(60, 30, 20, 0.34))" : "drop-shadow(10px 8px 18px rgba(70, 30, 60, 0.16))",
                }}
              >
                <Image
                  src={`/kp/glass-${b.k}.webp`}
                  alt={label ? "" : `Kuća prirode Premium 200 ml — ${(english ? NAMES_EN : NAMES)[b.k] ?? b.k}`}
                  fill
                  sizes={sizes}
                  preload={priority}
                  loading={priority ? "eager" : "lazy"}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
