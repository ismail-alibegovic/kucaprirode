import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/products";
import { RevealScope } from "@/components/kp/Reveal";
import { Button } from "@/components/kp/Button";

export const metadata: Metadata = {
  title: "Gdje kupiti",
  description: "Sokovi Kuće prirode dostupni su u velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u ugostiteljskim objektima.",
};

/* Everything below is taken from kucaprirode.ba — no individual stores or partners are named. */
export default function WherePage() {
  return (
    <RevealScope>
      <section className="bg-[#F6E3B4]">
        <div className="kp-container grid items-end gap-10 pb-0 pt-32 md:grid-cols-12 md:pt-44">
          <div data-reveal className="pb-12 md:col-span-7 md:pb-20">
            <h1 className="kp-page-title">Gdje kupiti</h1>
            <p className="kp-body mt-5 max-w-[48ch]">
              U velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u hotelima, restoranima i kafićima.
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
            <h2 className="kp-line-title">Za potrošače</h2>
            <ul className="kp-specs mt-6">
              <li>
                <strong>Tržni lanci.</strong> U velikom broju tržnih lanaca širom Bosne i Hercegovine.
              </li>
              <li>
                <strong>Apoteke.</strong> Car prirode sokovi dostupni su u apotekama širom BiH.{" "}
                <Link href="/proizvodi/car-prirode" className="font-semibold underline underline-offset-4">
                  Pogledaj liniju
                </Link>
              </li>
            </ul>
            <p className="kp-body mt-6">Tražite konkretno prodajno mjesto u vašem gradu? Pošaljite nam upit i javit ćemo vam gdje je najbliže.</p>
            <div className="mt-6 pt-2">
              <Button href="/kontakt?upit=prodajno-mjesto">Upit za prodajno mjesto</Button>
            </div>
          </article>

          <article data-lift className="flex flex-col bg-white p-7 ring-1 ring-black/10 md:p-10" style={{ borderTop: "5px solid #1E2A22" }}>
            <h2 className="kp-line-title">Za hotele, restorane, kafiće i distributere</h2>
            <ul className="kp-specs mt-6">
              <li>
                <strong>HoReCa Premium.</strong> Sokovi od 200 ml u staklenim flašicama za hotele, restorane i kafiće.{" "}
                <Link href="/proizvodi/horeca" className="font-semibold underline underline-offset-4">
                  Pogledaj liniju
                </Link>
              </li>
              <li>
                <strong>Direktna distribucija.</strong> Naš komercijalista će Vas posjetiti.
              </li>
            </ul>
            <p className="kp-body mt-6">Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam poruku.</p>
            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <Button href="/kontakt?upit=ugostiteljstvo">Poslovni upit</Button>
              <a href={company.phoneHref} className="kp-btn-outline">
                {company.phone}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="kp-container border-t border-black/20 pb-24 pt-14 md:pb-32 md:pt-20">
        <div data-reveal className="grid gap-8 md:grid-cols-12">
          <h2 className="kp-section-title md:col-span-5">Prisutni i na tržištima</h2>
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
