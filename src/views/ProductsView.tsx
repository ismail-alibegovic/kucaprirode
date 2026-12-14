import { getLines } from "@/data/catalog";
import { picker, type Lang } from "@/i18n/lang";
import { RevealScope } from "@/components/kp/Reveal";
import { LineCard } from "@/components/kp/LineCard";

export function ProductsView({ lang }: { lang: Lang }) {
  const t = picker(lang);
  const lines = getLines(lang);
  return (
    <RevealScope>
      <section className="kp-container pb-10 pt-32 md:pb-14 md:pt-44">
        <div data-reveal>
          <h1 className="kp-page-title">{t("Proizvodi", "Products")}</h1>
          <p className="kp-body mt-5 max-w-[54ch]">{t("Osam linija prirodnih sokova, sirupa i ledenih čajeva iz Tarčina — u staklu, PET ambalaži i pakovanjima za ugostiteljstvo.", "Eight lines of natural juices, syrups and iced teas from Tarčin: in glass, in PET bottles and in packs for hospitality.")}</p>
        </div>
      </section>
      <section className="kp-container pb-24 md:pb-32">
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
          {lines.map((l) => (
            <li key={l.slug}>
              <LineCard line={l} lang={lang} />
            </li>
          ))}
        </ul>
      </section>
    </RevealScope>
  );
}
