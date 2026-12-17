/* Original flat fruit silhouettes + fine line drawings, drawn for Kuća prirode.
   Same visual language as the reference (flat colour shape + 2 px black line
   detail), new drawings. ViewBox matches the reference art box (948×720) so the
   composition scale is identical. */

/** Soft highlight shared by every drawing, so the three fruits read as one family. */
function Shine({ x, y, rx, ry, rot = -35 }: { x: number; y: number; rx: number; ry: number; rot?: number }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill="#fff" opacity={0.3} />;
}

const LINE = { stroke: "#141010", strokeWidth: 2.2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, "data-draw": "" } as const;

/** Which layer of a drawing to render: the flat colour shape, the line drawing, or both. */
export type ArtPart = "blob" | "line" | "all";
type ArtProps = { color?: string; className?: string; part?: ArtPart };
const show = (part: ArtPart, layer: "blob" | "line") => part === "all" || part === layer;

/** Star-shaped calyx that sits on top of an aronia berry. */
function Calyx({ x, y, r = 16, rot = 0 }: { x: number; y: number; r?: number; rot?: number }) {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = ((i * 72 + rot) * Math.PI) / 180;
    const b = (((i * 72 + 36 + rot) * Math.PI) / 180);
    return `M${x} ${y} Q${x + Math.cos(b) * r * 0.55} ${y + Math.sin(b) * r * 0.55} ${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`;
  });
  return (
    <g>
      {pts.map((d, i) => (
        <path key={i} {...LINE} strokeWidth={1.8} d={d} />
      ))}
      <circle data-dot cx={x} cy={y} r={2.6} fill="#141010" />
    </g>
  );
}

export function AronijaArt({ color = "#8C55A3", className, part = "all" }: ArtProps) {
  // Tight cluster of four berries centred behind the bottle (box centre 474,360).
  return (
    <svg viewBox="0 0 948 720" className={className} aria-hidden>
      {show(part, "blob") && (
        <g data-blob>
          <path d="M252 438c0-74 58-130 130-130s132 56 132 128-60 132-132 132-130-56-130-130Z" fill={color} />
          <path d="M434 352c0-66 52-118 116-118s118 52 118 116-54 118-118 118-116-52-116-116Z" fill={color} />
          <path d="M428 566c0-52 42-94 94-94s94 42 94 94-42 92-94 92-94-40-94-92Z" fill={color} />
          <path d="M602 520c0-36 28-62 62-62s62 26 62 62-28 62-62 62-62-28-62-62Z" fill={color} />
          <Shine x={326} y={374} rx={30} ry={15} />
          <Shine x={500} y={290} rx={27} ry={14} />
          <Shine x={480} y={520} rx={21} ry={11} />
          <Shine x={645} y={500} rx={14} ry={8} />
        </g>
      )}
      {show(part, "line") && (
        <g data-line>
          <path {...LINE} d="M552 236c4-52 26-96 66-132" />
          <path {...LINE} d="M616 106c34-50 98-74 158-58-26 52-88 78-158 58Z" />
          <path {...LINE} d="M618 104c48 4 98-8 154-54" />
          <Calyx x={392} y={346} r={17} rot={8} />
          <Calyx x={560} y={268} r={16} rot={-12} />
          <Calyx x={540} y={500} r={14} rot={24} />
          <Calyx x={672} y={482} r={11} rot={-30} />
        </g>
      )}
    </svg>
  );
}

export function JagodaArt({ color = "#EE5A4E", className, part = "all" }: ArtProps) {
  // Berry body sits left of the bottle; sepals above it, seeds falling below.
  const seeds: [number, number, number][] = [
    [312, 360, -16],
    [392, 420, -6],
    [262, 452, -22],
    [350, 508, -12],
    [430, 520, 0],
    [304, 588, -18],
    [392, 618, -4],
    [470, 642, 10],
    [512, 690, 16],
  ];
  return (
    <svg viewBox="0 0 948 720" className={className} aria-hidden>
      {show(part, "blob") && (
        <g data-blob transform="translate(474 400) scale(0.88) translate(-474 -400)">
          <path
            d="M146 268c64-70 196-92 300-46 80 36 104 108 96 196-10 104-52 192-118 236-44 28-90 20-138-14C204 588 120 474 104 388c-10-52 10-88 42-120Z"
            fill={color}
          />
          <Shine x={222} y={344} rx={40} ry={20} rot={-40} />
        </g>
      )}
      {show(part, "line") && (
        <g data-line transform="translate(474 400) scale(0.88) translate(-474 -400)">
          {/* sepals + stem (line) */}
          <path {...LINE} d="M300 236c-34-32-90-42-146-26 38 32 92 42 146 26Z" />
          <path {...LINE} d="M308 232c-4-46 18-88 62-114 6 50-18 90-62 114Z" />
          <path {...LINE} d="M316 238c40-26 98-28 144 2-46 24-100 24-144-2Z" />
          <path {...LINE} d="M352 122c16-24 26-48 30-76" />
          {seeds.map(([x, y, r], i) => (
            <path
              key={i}
              {...LINE}
              strokeWidth={1.9}
              transform={`rotate(${r} ${x} ${y})`}
              d={`M${x} ${y - 15}c6 9 11 15 11 22a11 11 0 0 1-22 0c0-7 5-13 11-22Z`}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export function AnanasArt({ color = "#F4C531", className, part = "all" }: ArtProps) {
  // Pineapple wedge to the right of the bottle, crown drawn in line, a few chunks.
  return (
    <svg viewBox="0 0 948 720" className={className} aria-hidden>
      {show(part, "blob") && (
        <g data-blob transform="translate(474 400) scale(0.8) translate(-474 -400)">
          {/* wedge */}
          <path d="M560 300c90-30 196-14 262 44 34 30 20 76-14 96L612 560c-40 22-86 6-98-38l-30-120c-12-46 22-90 76-102Z" fill={color} />
          {/* small chunk below-left */}
          <path d="M300 520c30-30 84-34 112-6 26 26 18 70-14 92-34 22-82 18-102-10-18-24-16-56 4-76Z" fill={color} />
          <Shine x={700} y={345} rx={52} ry={15} rot={-14} />
          <Shine x={338} y={548} rx={26} ry={11} rot={-30} />
        </g>
      )}
      {show(part, "line") && (
        <g data-line transform="translate(474 400) scale(0.8) translate(-474 -400)">
          {/* wedge core & eyes (line) */}
          <path {...LINE} d="M600 330c-10 70 10 150 40 206" />
          {[
            [690, 360],
            [742, 402],
            [664, 432],
            [716, 474],
            [636, 498],
          ].map(([x, y], i) => (
            <path key={i} {...LINE} strokeWidth={1.8} d={`M${x - 12} ${y}l12-10 12 10-12 10Z`} />
          ))}
          {/* crown leaves (line) rising from top-left of the wedge */}
          <path {...LINE} d="M560 300c-30-60-34-128-8-196 26 62 30 128 8 196Z" />
          <path {...LINE} d="M566 300c4-70 34-130 92-170-4 70-36 128-92 170Z" />
          <path {...LINE} d="M552 302c-50-42-74-100-72-166 46 46 70 104 72 166Z" />
          <path {...LINE} d="M574 296c34-34 82-50 132-44-30 36-76 52-132 44Z" />
        </g>
      )}
    </svg>
  );
}
