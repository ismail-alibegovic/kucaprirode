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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Kuća prirode ${line.name} ${product.name}`,
    brand: { "@type": "Brand", name: "Kuća prirode" },
    description: product.description,
    image: product.image,
    category: line.name,
  };

  const facts: [string, string | undefined][] = [
    ["Zapremina", product.volume],
    ["Pakovanje", product.packaging],
    ["Transportno pakovanje", product.transport],
  ];

  return (
    <RevealScope>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grid lg:grid-cols-2">
        <div className="relative flex min-h-[64svh] items-end justify-center overflow-hidden px-6 pb-[7svh] pt-28 lg:sticky lg:top-0 lg:h-[100svh]" style={{ backgroundColor: product.tint }}>
          <div aria-hidden className="kp-ground absolute bottom-[5svh] left-1/2 h-[4svh] w-[44%] -translate-x-1/2" />
          <div data-par="30" className="relative h-[54svh] lg:h-[74svh]">
            <Image src={product.image} alt={`Kuća prirode ${line.name} ${product.name}`} width={w} height={h} priority sizes="(max-width: 1024px) 70vw, 36vw" className="kp-bottle-shadow h-full w-auto object-contain" />
          </div>
        </div>
        <div className="flex flex-col justify-center px-5 pb-16 pt-10 md:px-10 lg:px-16 lg:py-32 xl:px-24">
          <div data-reveal>
            <nav aria-label="Putanja" className="kp-meta">
              <Link href="/proizvodi" className="hover:underline">
                Proizvodi
              </Link>{" "}
              /{" "}
              <Link href={`/proizvodi/${line.slug}`} className="hover:underline">
                {line.name}
              </Link>
            </nav>
            <p className="mt-7 text-[15px] font-bold" style={{ color: product.color }}>
              {line.name}
              {product.kind ? ` · ${product.kind}` : ""}
            </p>
            <h1 className="kp-product-title mt-2">{product.name}</h1>
            <p className="kp-body mt-5 max-w-[48ch]">{product.description}</p>
            {product.without && (
              <p className="kp-body mt-5 max-w-[48ch] border-l-4 pl-4 font-semibold" style={{ borderColor: product.color }}>
                {product.without}
              </p>
            )}
          </div>

          <div data-reveal className="mt-9 max-w-[560px]">
            <dl className="grid grid-cols-2 gap-px bg-black/15 ring-1 ring-black/15">
              {facts
                .filter(([, v]) => v)
                .map(([k, v], i, arr) => (
                  <div key={k} className={`bg-white p-4 ${arr.length % 2 && i === arr.length - 1 ? "col-span-2" : ""}`}>
                    <dt className="kp-meta">{k}</dt>
                    <dd className={`mt-1 ${k === "Zapremina" ? "kp-ml" : "font-semibold leading-snug"}`}>{v}</dd>
                  </div>
                ))}
            </dl>
            <div className="mt-6">
              <h2 className="text-[15px] font-bold">Sastav</h2>
              <ul className="kp-specs mt-2">
                {product.composition.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            {product.price && (
              <p className="mt-6 flex items-baseline justify-between gap-4 border-t border-black/25 pt-4">
                <span className="kp-meta">Cijena</span>
                <span className="kp-ml">{product.price}</span>
              </p>
            )}
            <p className="kp-meta mt-1">Cijena prema cjenovniku objavljenom na kucaprirode.ba.</p>
          </div>

          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            <Button href="/gdje-kupiti">Gdje kupiti</Button>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Upit: ${line.name} ${product.name}`)}`} className="kp-btn-outline">
              Upit za distribuciju
            </a>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="kp-container kp-section border-t border-black/20">
          <div className="flex items-end justify-between gap-6">
            <h2 data-reveal className="kp-section-title">
              <span className="block">Iz iste linije</span>
            </h2>
            <Link href={`/proizvodi/${line.slug}`} className="hidden shrink-0 font-semibold underline underline-offset-4 md:block">
              Cijela linija {line.name}
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.slug} line={line} product={p} />
            ))}
          </div>
        </section>
      )}
    </RevealScope>
  );
}
