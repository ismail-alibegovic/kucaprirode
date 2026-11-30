import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLine, lines } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { Packshot } from "@/components/ui/Packshot";
import { Blob } from "@/components/ui/FruitArt";
import { ProductTile } from "@/components/product/ProductTile";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const dynamicParams = false;

export function generateStaticParams() {
  return lines.map((l) => ({ linija: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proizvodi/[linija]">): Promise<Metadata> {
  const { linija } = await params;
  const line = getLine(linija);
  if (!line) return {};
  return { title: `${line.name} — ${line.short}`, description: line.intro };
}

export default async function LinePage({ params }: PageProps<"/proizvodi/[linija]">) {
  const { linija } = await params;
  const line = getLine(linija);
  if (!line) notFound();
  const heroShots = line.hero.map((s) => line.products.find((p) => p.slug === s)!).filter(Boolean);
  const idx = lines.findIndex((l) => l.slug === line.slug);
  const next = lines[(idx + 1) % lines.length];

  return (
    <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: line.bg, color: line.ink }}>
        <div aria-hidden className="absolute -right-[10%] top-[10%] w-[80vw] md:w-[50vw]">
          <div data-par="1.5">
            <Blob variant={idx} color={line.accent} className="w-full opacity-90" />
          </div>
        </div>
        <div className="relative grid min-h-[100svh] grid-cols-1 items-end gap-10 px-gutter pb-14 pt-36 md:grid-cols-12 md:pb-20">
          <div className="relative z-20 md:col-span-7">
            <nav data-r aria-label="Putanja" className="eyebrow mb-6 opacity-70">
              <Link href="/proizvodi" className="hover:underline">
                Proizvodi
              </Link>{" "}
              / {line.name}
            </nav>
            <h1 data-split className="display text-[clamp(40px,7.6vw,150px)] [overflow-wrap:normal]">
              {line.name}
            </h1>
            <p data-r className="mt-6 text-xl font-semibold md:text-2xl">{line.short}</p>
            <p data-r className="mt-4 max-w-[48ch] text-lg leading-snug opacity-85">
              {line.intro}
            </p>
            <div data-r className="mt-8 flex flex-wrap gap-6 text-sm">
              <div>
                <p className="eyebrow opacity-60">Pakovanje</p>
                <p className="condensed mt-1 text-4xl">{line.volume}</p>
              </div>
              <div>
                <p className="eyebrow opacity-60">Proizvoda</p>
                <p className="condensed mt-1 text-4xl">{line.products.length}</p>
              </div>
              <div className="max-w-[24ch]">
                <p className="eyebrow opacity-60">Dostupnost</p>
                <p className="mt-2 leading-snug">{line.availability}</p>
              </div>
            </div>
          </div>
          <div className="relative flex h-[46svh] items-end justify-center md:col-span-5 md:h-[72svh]">
            {heroShots.map((p, k) => (
              <div
                key={p.slug}
                data-r
                className={`h-full ${k === 1 ? "z-10" : ""} ${k === 0 ? "-mr-[14%] h-[78%] -rotate-6" : ""} ${k === 2 ? "-ml-[14%] h-[70%] rotate-6" : ""}`}
              >
                <div data-float className="h-full">
                  <Packshot src={p.image} alt={`${line.name} — ${p.name}`} sizes="(max-width:768px) 40vw, 20vw" priority className="drop-shadow-[0_30px_30px_rgba(0,0,0,.25)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-gutter py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 data-rs className="display-lc text-[clamp(32px,4.4vw,72px)]">Okusi linije {line.name}</h2>
          <p data-rs className="hidden text-sm opacity-60 md:block">Odaberite proizvod za sastav i pakovanje</p>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 xl:grid-cols-4">
          {line.products.map((p, i) => (
            <ProductTile key={p.slug} line={line} product={p} index={i} />
          ))}
        </div>
      </section>

      {line.banner && (
        <section className="px-gutter pb-20">
          <div data-rs className="relative overflow-hidden bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={line.banner} alt={`${line.name} — asortiman`} className="w-full" loading="lazy" />
          </div>
        </section>
      )}

      <section className="grid gap-8 border-t border-ink/15 px-gutter py-20 md:grid-cols-2">
        <div data-rs>
          <p className="eyebrow mb-4">Distribucija</p>
          <p className="display-lc text-[clamp(28px,3.4vw,52px)]">Želite {line.name} u svojoj ponudi?</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="/kontakt">Poslovni upit</MagneticButton>
            <MagneticButton href="/gdje-kupiti" variant="outline">
              Gdje kupiti
            </MagneticButton>
          </div>
        </div>
        <Link
          data-rs
          href={`/proizvodi/${next.slug}`}
          className="group relative flex min-h-[240px] flex-col justify-between overflow-hidden p-8"
          style={{ backgroundColor: next.bg, color: next.ink }}
        >
          <span className="eyebrow opacity-70">Sljedeća linija →</span>
          <span className="display text-[clamp(40px,5vw,88px)] transition-transform duration-700 group-hover:translate-x-3">{next.name}</span>
        </Link>
      </section>
    </Reveal>
  );
}
