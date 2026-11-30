import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { company } from "@/data/products";
import { RevealScope } from "@/components/kp/Reveal";
import { ContactForm } from "@/components/product/ContactForm";
import { STORY } from "@/motion/config";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte Kuću prirode — Korča 2, 71244 Tarčin-Hadžići, Bosna i Hercegovina. Tel. +387 61 962 961.",
};

export default function ContactPage() {
  return (
    <RevealScope>
      <section className="kp-container grid gap-12 pb-20 pt-32 md:pb-28 md:pt-44 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-5">
          <h1 className="kp-page-title">Kontakt</h1>
          <p className="kp-body mt-5 max-w-[44ch]">
            Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam poruku i naš komercijalista će Vas posjetiti.
          </p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="text-[15px] font-bold">Posjetite nas</dt>
              <dd className="mt-1">
                <address className="not-italic">
                  {company.address.map((a) => (
                    <span key={a} className="block">
                      {a}
                    </span>
                  ))}
                </address>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] font-bold">Pozovite ili pišite</dt>
              <dd className="mt-1">
                <a href={company.phoneHref} className="block underline-offset-4 hover:underline">
                  {company.phone}
                </a>
                <a href={`mailto:${company.email}`} className="block underline-offset-4 hover:underline">
                  {company.email}
                </a>
              </dd>
            </div>
          </dl>
          <div aria-hidden className="relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block" style={{ backgroundColor: STORY.bg[0] }}>
            <ul className="absolute inset-x-0 bottom-0 flex h-[88%] items-end justify-center gap-1">
              {["aronija", "ananas", "jagoda"].map((k, i) => (
                <li key={k} className={`relative ${i === 1 ? "h-full" : "h-[86%]"}`} style={{ aspectRatio: "420 / 1040" }}>
                  <Image src={`/kp/glass-${k}.webp`} alt="" fill sizes="140px" className="kp-bottle-shadow object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div data-reveal className="lg:col-span-7">
          <div className="bg-[#F6EFE6] p-6 md:p-10">
            <h2 className="kp-section-title">Pošaljite upit</h2>
            <div className="mt-8">
              <Suspense fallback={null}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </RevealScope>
  );
}
