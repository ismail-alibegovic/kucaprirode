/* Single fruit pieces for the flavour slider hero, drawn for Kuća prirode in the
   same language as FruitArt (flat colour shape, soft highlight, fine dark line).
   Every piece shares one 200 × 200 box so the hero can size them by width alone. */

const LINE = { stroke: "#141010", strokeWidth: 3, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Shine({ x, y, rx, ry, rot = -35 }: { x: number; y: number; rx: number; ry: number; rot?: number }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill="#fff" opacity={0.32} />;
}

function Calyx({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  const d = Array.from({ length: 5 }, (_, i) => {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    return `M${x} ${y}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`;
  }).join("");
  return <path {...LINE} strokeWidth={2.6} d={d} />;
}

function Leaf({ color = "#5F9A48" }: { color?: string }) {
  return (
    <>
      <path d="M28 150C40 78 100 30 176 26c-6 76-52 140-132 146-8 0-14-8-16-22Z" fill={color} />
      <Shine x={98} y={78} rx={36} ry={9} rot={-38} />
      <path {...LINE} d="M40 162C78 118 118 74 166 36" />
      <path {...LINE} strokeWidth={2.4} d="M78 122l-8-34M104 94l-6-34M130 68l-2-26M92 110l34 4M120 82l32 2" />
    </>
  );
}

export type PieceKind =
  | "aronija-berry"
  | "aronija-cluster"
  | "jagoda-whole"
  | "jagoda-half"
  | "ananas-chunk"
  | "ananas-ring"
  | "visnja-single"
  | "visnja-pair"
  | "leaf";

export function FruitPiece({ kind }: { kind: PieceKind }) {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden focusable="false" style={{ display: "block", overflow: "visible" }}>
      {render(kind)}
    </svg>
  );
}

function render(kind: PieceKind) {
  switch (kind) {
    case "aronija-berry":
      return (
        <>
          <circle cx={100} cy={108} r={72} fill="#3F2350" />
          <Shine x={70} y={78} rx={22} ry={12} />
          <Calyx x={100} y={44} r={16} />
        </>
      );
    case "aronija-cluster":
      return (
        <>
          <path {...LINE} d="M100 30c-4 22-20 34-36 46M100 30c6 22 22 32 40 42M100 30c0-12 4-20 12-26" />
          <circle cx={64} cy={124} r={48} fill="#4B2A5E" />
          <circle cx={138} cy={122} r={46} fill="#3F2350" />
          <circle cx={100} cy={84} r={44} fill="#5A3470" />
          <Shine x={84} y={66} rx={14} ry={8} />
          <Shine x={46} y={106} rx={14} ry={8} />
          <Shine x={122} y={104} rx={13} ry={7} />
          <Calyx x={100} y={48} r={11} />
          <Calyx x={62} y={90} r={10} />
          <Calyx x={140} y={90} r={10} />
        </>
      );
    case "jagoda-whole":
      return (
        <>
          <path d="M36 74c26-26 102-28 128 0 22 24 4 76-24 104-18 18-44 18-62 0C50 150 14 98 36 74Z" fill="#E8434A" />
          <Shine x={66} y={96} rx={20} ry={10} rot={-50} />
          {[
            [70, 84], [100, 80], [130, 86], [56, 112], [86, 110], [116, 110], [144, 114],
            [72, 138], [102, 140], [128, 140], [90, 164], [112, 166],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 5}c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10Z`} fill="#F6D46B" />
          ))}
          <path d="M100 70c-18-20-46-22-66-10 22 16 44 18 66 10Zm0 0c18-20 46-22 66-10-22 16-44 18-66 10Zm0 0c-10-18-6-36 6-48 10 16 8 34-6 48Z" fill="#5E9C46" />
          <path {...LINE} d="M100 70c2-22 8-40 20-56" />
        </>
      );
    case "jagoda-half":
      return (
        <>
          <path d="M34 72c26-24 106-24 132 0 22 22 2 78-26 106-18 18-44 18-62 0C50 150 12 96 34 72Z" fill="#E8434A" />
          <path d="M50 82c22-16 78-16 100 0 14 14 0 58-22 82-14 14-38 14-52 0C54 140 38 96 50 82Z" fill="#F7A9AC" />
          <path d="M100 84c-10 26-10 52 0 80 10-28 10-54 0-80Z" fill="#FFF1EC" />
          <path {...LINE} strokeWidth={2.4} d="M70 100c6 12 16 20 26 24M130 100c-6 12-16 20-26 24M76 136c8 6 16 8 24 8M124 136c-8 6-16 8-24 8" />
          <path d="M100 66c-18-18-44-20-62-8 20 14 42 16 62 8Zm0 0c18-18 44-20 62-8-20 14-42 16-62 8Z" fill="#5E9C46" />
        </>
      );
    case "ananas-chunk":
      return (
        <>
          <path d="M40 66c40-24 98-28 136-6 10 6 12 18 6 28l-50 84c-8 14-28 18-42 8L30 120c-14-12-12-42 10-54Z" fill="#F6C945" />
          <path d="M44 72c38-20 92-22 126-4" stroke="#D99A2B" strokeWidth={10} strokeLinecap="round" fill="none" />
          <Shine x={92} y={90} rx={28} ry={9} rot={-14} />
          {[[70, 104], [110, 100], [146, 96], [90, 134], [126, 132], [110, 162]].map(([x, y], i) => (
            <path key={i} {...LINE} strokeWidth={2.4} d={`M${x - 9} ${y}l9-8 9 8-9 8Z`} />
          ))}
        </>
      );
    case "ananas-ring":
      return (
        <>
          <circle cx={100} cy={100} r={82} fill="#D99A2B" />
          <circle cx={100} cy={100} r={72} fill="#F6C945" />
          <circle cx={100} cy={100} r={50} fill="#FBDD7A" />
          <circle cx={100} cy={100} r={20} fill="#FFF3C4" />
          <Shine x={68} y={62} rx={24} ry={9} rot={-40} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <path key={i} {...LINE} strokeWidth={2.2} d={`M${(100 + Math.cos(a) * 26).toFixed(1)} ${(100 + Math.sin(a) * 26).toFixed(1)}L${(100 + Math.cos(a) * 62).toFixed(1)} ${(100 + Math.sin(a) * 62).toFixed(1)}`} />;
          })}
        </>
      );
    case "visnja-single":
      return (
        <>
          <path {...LINE} strokeWidth={3.4} d="M98 92c6-30 22-56 48-74" />
          <path d="M146 18c18-6 38 0 46 14-20 8-36 4-46-14Z" fill="#5F9A48" />
          <circle cx={92} cy={136} r={56} fill="#A8102C" />
          <Shine x={68} y={114} rx={16} ry={9} />
          <path {...LINE} d="M92 82c-4 6-4 12 0 18" />
        </>
      );
    case "visnja-pair":
      return (
        <>
          <path {...LINE} strokeWidth={3.4} d="M62 110c10-40 36-74 74-94M140 104c0-34 -2-62-4-88" />
          <path d="M136 16c22-10 44-2 54 14-24 10-42 4-54-14Z" fill="#5F9A48" />
          <circle cx={60} cy={146} r={44} fill="#B3122E" />
          <circle cx={142} cy={140} r={44} fill="#981029" />
          <Shine x={42} y={128} rx={12} ry={7} />
          <Shine x={124} y={122} rx={12} ry={7} />
        </>
      );
    case "leaf":
      return <Leaf />;
  }
}
