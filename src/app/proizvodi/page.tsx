import type { Metadata } from "next";
import Link from "next/link";
import { lines } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { Packshot } from "@/components/ui/Packshot";

export const metadata: Metadata = {
  title: "Proizvodi",
  description: "Kompletan asortiman Kuće prirode: Premium, Car prirode, Domaće, HoReCa Premium, PET Premium, voćni sirupi ADDA, Detox i ledeni čajevi.",
};

export default function ProductsPage() {
  return (
    <Reveal>
      <section className="px-gutter pb-16 pt-36 md:pt-44">
        <p data-r className="eyebrow mb-6">Asortiman</p>
        <h1 data-split className="display text-[clamp(40px,11.4vw,220px)]">
          Proizvodi
        </h1>
        <p data-r className="mt-8 max-w-[44ch] text-xl leading-snug text-ink/80">
          Osam linija prirodnih sokova, sirupa i ledenih čajeva iz Tarčina — u staklu, PET ambalaži i pakovanjima za ugostiteljstvo.
        </p>
      </section>
      <ul className="border-t border-ink/15">
        {lines.map((l, i) => (
          <li key={l.slug} data-rs className="border-b border-ink/15">
            <Link
              href={`/proizvodi/${l.slug}`}
              className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden px-gutter py-8 transition-colors duration-500 hover:text-[var(--line-ink)] md:py-10"
              style={{ ["--line-ink" as string]: l.ink }}
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-y-100"
                style={{ backgroundColor: l.bg }}
              />
              <span className="condensed relative col-span-2 text-3xl opacity-60 md:col-span-1">0{i + 1}</span>
              <span className="relative col-span-10 md:col-span-6">
                <span className="display block text-[clamp(36px,6vw,104px)] transition-colors duration-500">
                  {l.name}
                </span>
              </span>
              <span className="relative col-span-8 text-[15px] leading-snug md:col-span-3">
                {l.short}
                <span className="mt-1 block opacity-60">
                  {l.volume} · {l.products.length} proizvoda
                </span>
              </span>
              <span className="relative col-span-4 flex h-24 justify-end md:col-span-2 md:h-36">
                {l.products.slice(0, 3).map((p, k) => (
                  <span
                    key={p.slug}
                    className="-ml-6 h-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] first:ml-0 group-hover:-translate-y-2"
                    style={{ transitionDelay: `${k * 60}ms` }}
                  >
                    <Packshot src={p.image} alt="" sizes="80px" />
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="h-24" />
    </Reveal>
  );
}
