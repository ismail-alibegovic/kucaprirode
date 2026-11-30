import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company, getProduct, lines } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { Packshot } from "@/components/ui/Packshot";
import { Blob, Doodle, FruitShape, doodleFor } from "@/components/ui/FruitArt";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProductTile } from "@/components/product/ProductTile";

export const dynamicParams = false;

export function generateStaticParams() {
  return lines.flatMap((l) => l.products.map((p) => ({ linija: l.slug, proizvod: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/proizvodi/[linija]/[proizvod]">): Promise<Metadata> {
  const { linija, proizvod } = await params;
  const found = getProduct(linija, proizvod);
  if (!found) return {};
  return {
    title: `${found.product.name} · ${found.line.name}`,
    description: found.product.description,
    openGraph: { images: [found.product.image] },
  };
}

export default async function ProductPage({ params }: PageProps<"/proizvodi/[linija]/[proizvod]">) {
  const { linija, proizvod } = await params;
  const found = getProduct(linija, proizvod);
  if (!found) notFound();
  const { line, product } = found;
  const related = line.products.filter((p) => p.slug !== product.slug).slice(0, 4);

  const rows: [string, string | string[] | undefined][] = [
    ["Sastav", product.composition],
    ["Zapremina", product.volume],
    ["Pakovanje", product.packaging],
    ["Transportno pakovanje", product.transport],
    ["Cijena", product.price],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Kuća prirode ${line.name} ${product.name}`,
    brand: { "@type": "Brand", name: "Kuća prirode" },
    description: product.description,
    image: product.image,
    category: line.name,
  };

  return (
    <Reveal>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grid min-h-[100svh] grid-cols-1 lg:grid-cols-2">
        {/* Visual */}
        <div className="relative flex min-h-[78svh] items-center justify-center overflow-hidden pt-24 lg:sticky lg:top-0 lg:h-[100svh]" style={{ backgroundColor: product.tint }}>
          <div aria-hidden className="absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2">
            <div data-par="1">
              <Blob variant={product.slug.length} color={product.color} className="w-full opacity-90" />
            </div>
          </div>
          <div aria-hidden className="absolute right-[10%] top-[22%] w-[16%]">
            <div data-float>
              <FruitShape fruit={product.fruit} color={product.color} className="w-full" />
            </div>
          </div>
          <Doodle kind={doodleFor(product.fruit)} className="absolute bottom-[12%] left-[10%] w-[18%] text-ink/80" />
          <div data-r className="relative z-10 h-[62svh] lg:h-[74svh]">
            <div data-float className="h-full -rotate-3">
              <Packshot src={product.image} alt={`Kuća prirode ${line.name} ${product.name}`} sizes="(max-width:1024px) 70vw, 36vw" priority className="drop-shadow-[0_40px_40px_rgba(0,0,0,.25)]" />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center px-gutter pb-20 pt-12 lg:pt-36">
          <nav data-r aria-label="Putanja" className="eyebrow mb-8 opacity-70">
            <Link href="/proizvodi" className="hover:underline">
              Proizvodi
            </Link>{" "}
            /{" "}
            <Link href={`/proizvodi/${line.slug}`} className="hover:underline">
              {line.name}
            </Link>
          </nav>
          <p data-r className="eyebrow mb-3" style={{ color: product.color }}>
            {line.name} · {product.kind}
          </p>
          <h1 data-split className="display-lc text-[clamp(44px,6vw,104px)]">
            {product.name}
          </h1>
          <p data-r className="mt-6 max-w-[46ch] text-lg leading-snug text-ink/80 md:text-xl">
            {product.description}
          </p>
          {product.without && (
            <p data-r className="mt-5 max-w-[46ch] border-l-4 pl-4 text-[15px] font-medium leading-snug" style={{ borderColor: product.color }}>
              {product.without}
            </p>
          )}

          <dl data-r className="mt-10 text-[15px]">
            {rows
              .filter(([, v]) => v && (!Array.isArray(v) || v.length))
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 border-t border-ink/15 py-4">
                  <dt className="eyebrow pt-1 opacity-60">{k}</dt>
                  <dd className="col-span-2">
                    {Array.isArray(v) ? (
                      <ul className="space-y-1">
                        {v.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    ) : k === "Zapremina" ? (
                      <span className="condensed text-4xl">{v}</span>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
          </dl>
          <p data-r className="mt-2 text-xs text-ink/50">Cijena prema cjenovniku objavljenom na kucaprirode.ba.</p>

          <div data-r className="mt-10 flex flex-wrap gap-3">
            <MagneticButton href="/gdje-kupiti">Gdje kupiti</MagneticButton>
            <MagneticButton href={`mailto:${company.email}?subject=${encodeURIComponent(`Upit: ${line.name} ${product.name}`)}`} variant="outline">
              Upit za distribuciju
            </MagneticButton>
          </div>
          <p data-r className="mt-6 text-sm text-ink/60">Dostupnost: {line.availability}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-ink/15 px-gutter py-20">
          <div className="mb-10 flex items-end justify-between">
            <h2 data-rs className="display-lc text-[clamp(30px,4vw,64px)]">Iz iste linije</h2>
            <Link data-rs href={`/proizvodi/${line.slug}`} className="text-sm font-semibold underline underline-offset-4">
              Sve iz linije {line.name} →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
            {related.map((p, i) => (
              <ProductTile key={p.slug} line={line} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </Reveal>
  );
}
