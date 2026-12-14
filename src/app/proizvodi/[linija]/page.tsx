import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLine, lines } from "@/data/products";
import { sizeOf } from "@/data/imageSizes";
import { RevealScope } from "@/components/kp/Reveal";
import { ProductCard } from "@/components/kp/ProductCard";
import { Button } from "@/components/kp/Button";
import { DetoxPrograms } from "@/components/kp/DetoxPrograms";
import { lineTheme } from "@/lib/lineTheme";

export const dynamicParams = false;

export function generateStaticParams() {
  return lines.map((l) => ({ linija: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proizvodi/[linija]">): Promise<Metadata> {
  const { linija } = await params;
  const line = getLine(linija);
  return line ? { title: `${line.name} — ${line.short}`, description: line.intro } : {};
}

export default async function LinePage({ params }: PageProps<"/proizvodi/[linija]">) {
  const { linija } = await params;
  const line = getLine(linija);
  if (!line) notFound();
  const shots = line.hero.map((s) => line.products.find((p) => p.slug === s)!).filter(Boolean);
  const next = lines[(lines.findIndex((l) => l.slug === line.slug) + 1) % lines.length];
  const t = lineTheme(line);
  const nt = lineTheme(next);

  return (
    <RevealScope>
      <section style={{ backgroundColor: t.surface, color: t.ink, borderTop: `6px solid ${t.accent}` }}>
        <div className="kp-container grid items-end gap-10 pb-14 pt-32 md:min-h-[78svh] md:grid-cols-12 md:pb-16 md:pt-40">
          <div data-reveal className="md:col-span-7">
            <nav aria-label="Putanja" className="text-sm opacity-70">
              <Link href="/proizvodi" className="hover:underline">
                Proizvodi
              </Link>{" "}
              / {line.name}
            </nav>
            <h1 className="kp-page-title mt-5">{line.name}</h1>
            <p className="kp-body mt-6 max-w-[46ch]">{line.intro}</p>
            <ul className="kp-specs mt-10 max-w-[360px] [&>li]:border-current/30">
              <li>
                <span className="kp-ml !text-[28px]">{line.volume}</span>
              </li>
              <li>{line.products.length} proizvoda</li>
              <li>{line.availability}</li>
            </ul>
          </div>
          <div className="relative flex h-[40svh] items-end justify-center md:col-span-5 md:h-[60svh]">
            <div aria-hidden className="kp-ground absolute bottom-0 left-1/2 h-[5%] w-[80%] -translate-x-1/2" />
            {shots.map((p, k) => {
              const [w, h] = sizeOf(p.image);
              return (
                <div key={p.slug} data-par={40 + k * 30} className={`h-full ${k === 1 ? "z-10" : "h-[86%]"} ${k === 0 ? "-mr-[10%]" : ""} ${k === 2 ? "-ml-[10%]" : ""}`}>
                  <Image src={p.image} alt={`${line.name} — ${p.name}`} width={w} height={h} priority sizes="(max-width: 767px) 35vw, 18vw" className="kp-bottle-shadow h-full w-auto object-contain" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="kp-container kp-section">
        <h2 data-reveal className="kp-section-title">
          <span className="block">Okusi</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
          {line.products.map((p) => (
            <ProductCard key={p.slug} line={line} product={p} />
          ))}
        </div>
      </section>

      {line.slug === "detox" && <DetoxPrograms accent={t.accent} />}

      <section className="kp-container grid gap-10 border-t border-black/20 py-16 md:grid-cols-2 md:py-24">
        <div data-reveal>
          <p className="kp-ml">Distribucija</p>
          <p className="kp-body mt-4 max-w-[40ch]">Želite {line.name} u ponudi svog prodajnog ili ugostiteljskog objekta? Pošaljite upit i naš komercijalista će Vas posjetiti.</p>
          <div className="mt-8">
            <Button href="/kontakt">Poslovni upit</Button>
          </div>
        </div>
        <Link href={`/proizvodi/${next.slug}`} className="group flex min-h-[220px] flex-col justify-between p-8" style={{ backgroundColor: nt.surface, color: nt.ink, borderTop: `5px solid ${nt.accent}` }}>
          <span className="text-sm font-semibold">Sljedeća linija</span>
          <span className="kp-line-title transition-transform duration-500 ease-[ease] group-hover:translate-x-3">{next.name}</span>
        </Link>
      </section>
    </RevealScope>
  );
}
