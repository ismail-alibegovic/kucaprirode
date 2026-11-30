import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/data/products";
import { RevealScope } from "@/components/kp/Reveal";
import { ContactForm } from "@/components/product/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte Kuću prirode — Korča 2, 71244 Tarčin-Hadžići, Bosna i Hercegovina. Tel. +387 61 962 961.",
};

export default function ContactPage() {
  return (
    <RevealScope>
      <section className="grid min-h-[100svh] lg:grid-cols-2">
        <div className="flex flex-col justify-between px-5 pb-16 pt-36 md:px-10 lg:px-20">
          <div data-reveal>
            <h1 className="kp-name">Kontakt</h1>
            <p className="kp-body mt-8 max-w-[44ch]">
              Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam mail i naš komercijalista će Vas posjetiti.
            </p>
          </div>
          <div data-reveal className="mt-14 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="kp-ml !text-[22px]">Posjetite nas</p>
              <address className="mt-2 not-italic">
                {company.address.map((a) => (
                  <span key={a} className="block">
                    {a}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <p className="kp-ml !text-[22px]">Pozovite / pišite</p>
              <a href={company.phoneHref} className="mt-2 block hover:underline">
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="block hover:underline">
                {company.email}
              </a>
            </div>
          </div>
          <div data-reveal className="mt-14">
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
        <div className="relative hidden min-h-[60svh] overflow-hidden bg-[#EDD3E3] lg:block">
          <Image src="/kp/hero-set-mobile.webp" alt="Kuća prirode Premium 200 ml" fill sizes="50vw" className="object-cover object-[50%_85%]" />
        </div>
      </section>
    </RevealScope>
  );
}
