import Link from "next/link";
import type { Line, Product } from "@/data/products";
import { Packshot } from "@/components/ui/Packshot";
import { FruitShape } from "@/components/ui/FruitArt";

export function ProductTile({ line, product, index }: { line: Line; product: Product; index: number }) {
  return (
    <Link
      href={`/proizvodi/${line.slug}/${product.slug}`}
      data-rs
      className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-5 md:p-7"
      style={{ backgroundColor: product.tint }}
    >
      <div className="flex items-start justify-between text-ink">
        <span className="condensed text-2xl opacity-60">{String(index + 1).padStart(2, "0")}</span>
        <span className="eyebrow">{product.volume}</span>
      </div>
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-100 group-hover:opacity-100"
      >
        <FruitShape fruit={product.fruit} color={product.color} className="w-full" />
      </div>
      <div className="absolute inset-x-0 bottom-[22%] top-[14%] flex justify-center">
        <div className="h-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-3 group-hover:-rotate-6">
          <Packshot src={product.image} alt={`${line.name} — ${product.name}`} sizes="(max-width:768px) 45vw, 22vw" className="drop-shadow-[0_20px_24px_rgba(0,0,0,.2)]" />
        </div>
      </div>
      <div className="relative z-10 text-ink">
        <p className="text-[13px] opacity-70">{product.kind}</p>
        <h3 className="display-lc mt-1 text-[clamp(20px,2vw,30px)]">{product.name}</h3>
      </div>
    </Link>
  );
}
