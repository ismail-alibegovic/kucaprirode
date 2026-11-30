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

/* Channels exactly as published on kucaprirode.ba */
const channels = [
  ["Tržni lanci", "U velikom broju tržnih lanaca širom Bosne i Hercegovine.", "/proizvodi"],
  ["Apoteke", "Car prirode sokovi dostupni su u apotekama širom BiH.", "/proizvodi/car-prirode"],
  ["Ugostiteljstvo", "HoReCa Premium — sokovi od 200 ml za hotele, restorane i kafiće.", "/proizvodi/horeca"],
] as const;

export default function WherePage() {
  return (
    <RevealScope>
      <section className="bg-[#F2C766]">
        <div className="kp-container grid min-h-[80svh] items-end gap-10 pb-16 pt-36 md:grid-cols-12">
          <div data-reveal className="md:col-span-7">
            <h1 className="kp-section-title kp-section-title--xl">
              <span className="block">Gdje</span>
              <span className="block">kupiti?</span>
            </h1>
            <p className="kp-body mt-8 max-w-[40ch]">U velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine.</p>
          </div>
          <div data-par="60" className="relative h-[46svh] md:col-span-5 md:h-[64svh]">
            <Image src="/kp/hero-set-mobile.webp" alt="Kuća prirode Premium 200 ml: Aronija, Ananas, Višnja" fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover object-[50%_80%]" />
          </div>
        </div>
      </section>
      <ul className="kp-container border-t border-black/25 py-6">
        {channels.map(([k, v, href], i) => (
          <li key={k} className="border-b border-black/25">
            <Link href={href} className="group grid grid-cols-12 items-baseline gap-4 py-8 md:py-10">
              <span className="kp-ml col-span-2 !text-[22px] text-ink/50 md:col-span-1">0{i + 1}</span>
              <span className="kp-line-title col-span-10 transition-transform duration-500 ease-[ease] group-hover:translate-x-3 md:col-span-6">{k}</span>
              <span className="kp-body col-span-12 md:col-span-5">{v}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="kp-container grid gap-10 py-20 md:grid-cols-12">
        <div data-reveal className="md:col-span-5">
          <p className="kp-ml">Prisutni i na tržištima</p>
          <ul className="kp-specs mt-4 max-w-[360px]">
            {company.markets.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <div data-reveal className="md:col-span-6 md:col-start-7">
          <p className="kp-section-title">
            <span className="block">Za Vaš objekat</span>
          </p>
          <p className="kp-body mt-6 max-w-[44ch]">
            Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam mail i naš komercijalista će Vas posjetiti.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/kontakt">Pošaljite upit</Button>
            <a href={company.phoneHref} className="inline-flex h-14 items-center border border-ink px-8 text-[17px] transition-colors duration-300 hover:bg-ink hover:text-white">
              {company.phone}
            </a>
          </div>
        </div>
      </section>
    </RevealScope>
  );
}
