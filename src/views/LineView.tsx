import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLineIn, getLines } from "@/data/catalog";
import { picker, routes, type Lang } from "@/i18n/lang";
import { sizeOf } from "@/data/imageSizes";
import { RevealScope } from "@/components/kp/Reveal";
import { ProductCard } from "@/components/kp/ProductCard";
import { Button } from "@/components/kp/Button";
import { DetoxPrograms } from "@/components/kp/DetoxPrograms";
import { lineTheme } from "@/lib/lineTheme";

export function LineView({ slug, lang }: { slug: string; lang: Lang }) {
  const tr = picker(lang);
  const r = routes(lang);
  const lines = getLines(lang);
  const line = getLineIn(slug, lang);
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
            <nav aria-label={tr("Putanja", "Breadcrumb")} className="text-sm opacity-70">
              <Link href={r.products} className="hover:underline">
                {tr("Proizvodi", "Products")}
              </Link>{" "}
              / {line.name}
            </nav>
            <h1 className="kp-page-title mt-5">{line.name}</h1>
            <p className="kp-body mt-6 max-w-[46ch]">{line.intro}</p>
            <ul className="kp-specs mt-10 max-w-[360px] [&>li]:border-current/30">
              <li>
                <span className="kp-ml !text-[28px]">{line.volume}</span>
              </li>
              <li>{line.products.length} {tr("proizvoda", "products")}</li>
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
          <span className="block">{tr("Okusi", "Flavours")}</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
          {line.products.map((p) => (
            <ProductCard key={p.slug} line={line} product={p} lang={lang} />
          ))}
        </div>
      </section>

      {line.slug === "detox" && <DetoxPrograms accent={t.accent} />}

      <section className="kp-container grid gap-10 border-t border-black/20 py-16 md:grid-cols-2 md:py-24">
        <div data-reveal>
          <p className="kp-ml">{tr("Distribucija", "Distribution")}</p>
          <p className="kp-body mt-4 max-w-[40ch]">
            {tr(
              `Želite ${line.name} u ponudi svog prodajnog ili ugostiteljskog objekta? Pošaljite upit i naš komercijalista će Vas posjetiti.`,
              `Would you like to offer ${line.name} in your shop, hotel, restaurant or café? Send us an enquiry and our sales representative will visit you.`,
            )}
          </p>
          <div className="mt-8">
            <Button href={r.contact}>{tr("Poslovni upit", "Business enquiry")}</Button>
          </div>
        </div>
        <Link href={r.line(next.slug)} className="group flex min-h-[220px] flex-col justify-between p-8" style={{ backgroundColor: nt.surface, color: nt.ink, borderTop: `5px solid ${nt.accent}` }}>
          <span className="text-sm font-semibold">{tr("Sljedeća linija", "Next line")}</span>
          <span className="kp-line-title transition-transform duration-500 ease-[ease] group-hover:translate-x-3">{next.name}</span>
        </Link>
      </section>
    </RevealScope>
  );
}
