import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { lines } from "@/data/products";
import { sizeOf } from "@/data/imageSizes";
import { RevealScope } from "@/components/kp/Reveal";

export const metadata: Metadata = {
  title: "Proizvodi",
  description: "Asortiman Kuće prirode: Premium, Car prirode, Domaće, HoReCa Premium, PET Premium, ADDA voćni sirupi, Detox i ledeni čajevi.",
};

export default function ProductsPage() {
  return (
    <RevealScope>
      <section className="kp-container pb-16 pt-36 md:pt-44">
        <div data-reveal>
          <h1 className="kp-name">Proizvodi</h1>
          <p className="kp-body mt-8 max-w-[44ch]">Osam linija prirodnih sokova, sirupa i ledenih čajeva iz Tarčina — u staklu, PET ambalaži i pakovanjima za ugostiteljstvo.</p>
        </div>
      </section>
      <ul className="kp-container border-t border-black/25 pb-24">
        {lines.map((l) => (
          <li key={l.slug} className="border-b border-black/25">
            <Link href={`/proizvodi/${l.slug}`} className="group grid grid-cols-12 items-center gap-4 py-8 md:py-10">
              <span data-reveal className="col-span-12 md:col-span-6">
                <span className="kp-line-title block transition-transform duration-500 ease-[ease] group-hover:translate-x-3">{l.name}</span>
              </span>
              <span className="col-span-7 md:col-span-3">
                <span className="block font-bold">{l.short}</span>
                <span className="mt-1 block text-sm text-ink/60">
                  {l.volume} · {l.products.length} proizvoda
                </span>
              </span>
              <span className="col-span-5 flex h-24 justify-end md:col-span-3 md:h-32">
                {l.products.slice(0, 3).map((p, k) => {
                  const [w, h] = sizeOf(p.image);
                  return (
                    <Image
                      key={p.slug}
                      src={p.image}
                      alt=""
                      width={w}
                      height={h}
                      sizes="80px"
                      className="-ml-5 h-full w-auto object-contain transition-transform duration-500 ease-[ease] first:ml-0 group-hover:-translate-y-2"
                      style={{ transitionDelay: `${k * 60}ms` }}
                    />
                  );
                })}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </RevealScope>
  );
}
