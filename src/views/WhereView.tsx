import Image from "next/image";
import Link from "next/link";
import { getCompany } from "@/data/catalog";
import { picker, routes, type Lang } from "@/i18n/lang";
import { RevealScope } from "@/components/kp/Reveal";
import { Button } from "@/components/kp/Button";

/* Everything below is taken from kucaprirode.ba — no individual stores or partners are named. */
export function WhereView({ lang }: { lang: Lang }) {
  const t = picker(lang);
  const r = routes(lang);
  const company = getCompany(lang);
  return (
    <RevealScope>
      <section className="bg-[#F6E3B4]">
        <div className="kp-container grid items-end gap-10 pb-8 pt-32 md:grid-cols-12 md:pb-10 md:pt-44">
          <div data-reveal className="pb-12 md:col-span-7 md:pb-20">
            <h1 className="kp-page-title">{t("Gdje kupiti", "Where to buy")}</h1>
            <p className="kp-body mt-5 max-w-[48ch]">
              {t(
                "U velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u hotelima, restoranima i kafićima.",
                "In many supermarket chains and pharmacies across Bosnia and Herzegovina, and in hotels, restaurants and cafés.",
              )}
            </p>
          </div>
          <ul aria-hidden className="relative flex h-[min(34svh,calc((100vw-40px)*0.8),300px)] items-end justify-center gap-1 md:col-span-5 md:h-[min(46svh,calc((100vw-80px)*0.32),460px)]">
            {["aronija", "ananas", "jagoda"].map((k, i) => (
              <li key={k} className={`relative ${i === 1 ? "h-full" : "h-[86%]"}`} style={{ aspectRatio: "420 / 1040" }}>
                <Image src={`/kp/glass-${k}.webp`} alt="" fill sizes="180px" className="kp-bottle-shadow object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="kp-container kp-section">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <article data-lift className="flex flex-col bg-white p-7 ring-1 ring-black/10 md:p-10" style={{ borderTop: "5px solid #B3262B" }}>
            <h2 className="kp-line-title">{t("Za potrošače", "For shoppers")}</h2>
            <ul className="kp-specs mt-6">
              <li>
                <strong>{t("Tržni lanci.", "Supermarkets.")}</strong> {t("U velikom broju tržnih lanaca širom Bosne i Hercegovine.", "In many supermarket chains across Bosnia and Herzegovina.")}
              </li>
              <li>
                <strong>{t("Apoteke.", "Pharmacies.")}</strong> {t("Car prirode sokovi dostupni su u apotekama širom BiH.", "Car prirode juices are sold in pharmacies across Bosnia and Herzegovina.")}{" "}
                <Link href={r.line("car-prirode")} className="font-semibold underline underline-offset-4">
                  {t("Pogledaj liniju", "View the line")}
                </Link>
              </li>
            </ul>
            <p className="kp-body mt-6">{t("Tražite konkretno prodajno mjesto u vašem gradu? Pošaljite nam upit i javit ćemo vam gdje je najbliže.", "Looking for a shop in your town? Send us an enquiry and we will tell you where the nearest one is.")}</p>
            <div className="mt-6 pt-2">
              <Button href={`${r.contact}?upit=prodajno-mjesto`}>{t("Upit za prodajno mjesto", "Ask about shops")}</Button>
            </div>
          </article>

          <article data-lift className="flex flex-col bg-white p-7 ring-1 ring-black/10 md:p-10" style={{ borderTop: "5px solid #1E2A22" }}>
            <h2 className="kp-line-title">{t("Za hotele, restorane, kafiće i distributere", "For hotels, restaurants, cafés and distributors")}</h2>
            <ul className="kp-specs mt-6">
              <li>
                <strong>HoReCa Premium.</strong> {t("Sokovi od 200 ml u staklenim flašicama za hotele, restorane i kafiće.", "200 ml juices in glass bottles for hotels, restaurants and cafés.")}{" "}
                <Link href={r.line("horeca")} className="font-semibold underline underline-offset-4">
                  {t("Pogledaj liniju", "View the line")}
                </Link>
              </li>
              <li>
                <strong>{t("Direktna distribucija.", "Direct distribution.")}</strong> {t("Naš komercijalista će Vas posjetiti.", "Our sales representative will visit you.")}
              </li>
            </ul>
            <p className="kp-body mt-6">{t("Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam poruku.", "If you would like to offer our juices in your shop, hotel, restaurant or café, send us a message.")}</p>
            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <Button href={`${r.contact}?upit=ugostiteljstvo`}>{t("Poslovni upit", "Business enquiry")}</Button>
              <a href={company.phoneHref} className="kp-btn-outline">
                {company.phone}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="kp-container border-t border-black/20 pb-24 pt-14 md:pb-32 md:pt-20">
        <div data-reveal className="grid gap-8 md:grid-cols-12">
          <h2 className="kp-section-title md:col-span-5">{t("Prisutni i na tržištima", "Also sold in")}</h2>
          <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-7">
            {company.markets.map((m) => (
              <li key={m} className="border-t border-black/20 py-3 text-[17px]">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </RevealScope>
  );
}
