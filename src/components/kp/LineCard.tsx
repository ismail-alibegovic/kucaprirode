import Image from "next/image";
import Link from "next/link";
import type { Line } from "@/data/products";
import { sizeOf } from "@/data/imageSizes";
import { lineTheme } from "@/lib/lineTheme";
import { picker, routes, type Lang } from "@/i18n/lang";

/** Catalogue card of one product line: large packaging on a soft category surface, name, short copy, pack size. */
export function LineCard({ line, lang = "bs" }: { line: Line; lang?: Lang }) {
  const tr = picker(lang);
  const t = lineTheme(line);
  const shots = line.hero.map((s) => line.products.find((p) => p.slug === s)).filter(Boolean) as Line["products"];
  return (
    <Link data-lift href={routes(lang).line(line.slug)} className="group flex h-full flex-col bg-white ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,.35)]">
      <div className="relative flex aspect-[4/3] items-end justify-center overflow-hidden px-6 pt-8 md:aspect-[16/11]" style={{ backgroundColor: t.surface, borderTop: `5px solid ${t.accent}` }}>
        <div aria-hidden className="kp-ground absolute bottom-[3%] left-1/2 h-[6%] w-[70%] -translate-x-1/2" />
        {shots.map((p, k) => {
          const [w, h] = sizeOf(p.image);
          const centre = shots.length === 3 ? k === 1 : k === 0;
          return (
            <Image
              key={p.slug}
              src={p.image}
              alt={`${line.name} — ${p.name}`}
              width={w}
              height={h}
              sizes="(max-width: 767px) 40vw, 18vw"
              className={`kp-bottle-shadow relative w-auto object-contain transition-transform duration-500 ease-[ease] group-hover:-translate-y-2 ${centre ? "z-10 h-[92%]" : "h-[80%]"} ${k ? "-ml-4" : ""}`}
              style={{ transitionDelay: `${k * 50}ms` }}
            />
          );
        })}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h2 className="kp-line-title">{line.name}</h2>
        <p className="font-semibold leading-snug">{line.short}</p>
        <p className="kp-meta">
          {line.volume} · {line.products.length} {tr("proizvoda", "products")}
        </p>
        <span className="mt-auto pt-3 text-[15px] font-semibold underline decoration-2 underline-offset-4" style={{ textDecorationColor: t.accent }}>
          {tr("Pogledaj liniju", "View the line")}
        </span>
      </div>
    </Link>
  );
}
