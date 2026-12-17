import Image from "next/image";
import Link from "next/link";
import type { Line, Product } from "@/data/products";
import { sizeOf } from "@/data/imageSizes";
import { routes, type Lang } from "@/i18n/lang";

/** Catalogue card: flavour-tint field, real packshot, name, type and volume. Hover lifts the bottle (CSS). */
export function ProductCard({ line, product, lang = "bs" }: { line: Line; product: Product; lang?: Lang }) {
  const [w, h] = sizeOf(product.image);
  return (
    <Link data-lift href={routes(lang).product(line.slug, product.slug)} className="group block">
      <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden pb-[6%] pt-[10%]" style={{ backgroundColor: product.tint }}>
        <Image
          src={product.image}
          alt={`${line.name} — ${product.name}`}
          width={w}
          height={h}
          sizes="(max-width: 767px) 45vw, 22vw"
          className="kp-bottle-shadow h-full w-auto max-w-[88%] object-contain transition-transform duration-500 ease-[ease] group-hover:-translate-y-2"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-bold leading-tight">{product.name}</p>
          <p className="kp-meta mt-1">{product.kind}</p>
        </div>
        <p className="kp-ml shrink-0 !text-[22px]">{product.volume}</p>
      </div>
    </Link>
  );
}
