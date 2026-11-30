import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company, getProduct, lines } from "@/data/products";
import { sizeOf } from "@/data/imageSizes";
import { RevealScope } from "@/components/kp/Reveal";
import { ProductCard } from "@/components/kp/ProductCard";
import { Button } from "@/components/kp/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return lines.flatMap((l) => l.products.map((p) => ({ linija: l.slug, proizvod: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/proizvodi/[linija]/[proizvod]">): Promise<Metadata> {
  const { linija, proizvod } = await params;
  const f = getProduct(linija, proizvod);
  return f ? { title: `${f.product.name} · ${f.line.name}`, description: f.product.description, openGraph: { images: [f.product.image] } } : {};
}

export default async function ProductPage({ params }: PageProps<"/proizvodi/[linija]/[proizvod]">) {
  const { linija, proizvod } = await params;
  const found = getProduct(linija, proizvod);
  if (!found) notFound();
  const { line, product } = found;
  const related = line.products.filter((p) => p.slug !== product.slug).slice(0, 4);
  const [w, h] = sizeOf(product.image);
  const rows: [string, string | readonly string[] | undefined][] = [
    ["Sastav", product.composition],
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
    <RevealScope>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grid min-h-[100svh] lg:grid-cols-2">
        <div className="relative flex min-h-[72svh] items-end justify-center overflow-hidden pb-[6svh] pt-28 lg:sticky lg:top-0 lg:h-[100svh]" style={{ backgroundColor: product.tint }}>
          <div data-par="50" className="h-[56svh] lg:h-[72svh]">
            <Image src={product.image} alt={`Kuća prirode ${line.name} ${product.name}`} width={w} height={h} priority sizes="(max-width: 1024px) 70vw, 36vw" className="h-full w-auto object-contain" />
          </div>
        </div>
        <div className="kp-container flex flex-col justify-center !w-auto px-5 pb-20 pt-12 md:px-10 lg:px-16 lg:pt-36">
          <div data-reveal>
            <nav aria-label="Putanja" className="text-sm text-ink/60">
              <Link href="/proizvodi" className="hover:underline">
                Proizvodi
              </Link>{" "}
              /{" "}
              <Link href={`/proizvodi/${line.slug}`} className="hover:underline">
                {line.name}
              </Link>
            </nav>
            <p className="mt-8 text-sm font-bold uppercase tracking-wide" style={{ color: product.color }}>
              {line.name} · {product.kind}
            </p>
            <h1 className="kp-product-title mt-3">{product.name}</h1>
            <p className="kp-body mt-6 max-w-[46ch]">{product.description}</p>
            {product.without && <p className="kp-statement mt-8 max-w-[30ch] !text-[22px]">{product.without}</p>}
          </div>
          <div data-reveal className="mt-10 max-w-[520px]">
            <p className="kp-ml">{product.volume}</p>
            <dl className="mt-2">
              {rows
                .filter(([, v]) => v && (!Array.isArray(v) || v.length))
                .map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-4 border-t border-black/25 py-4">
                    <dt className="text-sm text-ink/60">{k}</dt>
                    <dd className="col-span-2">{Array.isArray(v) ? v.map((x) => <span key={x} className="block">{x}</span>) : v}</dd>
                  </div>
                ))}
            </dl>
            <p className="mt-2 text-xs text-ink/50">Cijena prema cjenovniku objavljenom na kucaprirode.ba.</p>
          </div>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <Button href="/gdje-kupiti">Gdje kupiti</Button>
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(`Upit: ${line.name} ${product.name}`)}`}
              className="inline-flex h-14 items-center border border-ink px-8 text-[17px] transition-colors duration-300 hover:bg-ink hover:text-white"
            >
              Upit za distribuciju
            </a>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="kp-container border-t border-black/25 py-20">
          <h2 data-reveal className="kp-section-title">
            <span className="block">Iz iste linije</span>
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {related.map((p) => (
              <ProductCard key={p.slug} line={line} product={p} />
            ))}
          </div>
        </section>
      )}
    </RevealScope>
  );
}
