import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/product/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte Kuću prirode — Korča 2, 71244 Tarčin-Hadžići, Bosna i Hercegovina. Tel. +387 61 962 961.",
};

export default function ContactPage() {
  return (
    <Reveal>
      <section className="grid min-h-[100svh] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-between px-gutter pb-14 pt-36">
          <div>
            <p data-r className="eyebrow mb-6">Kontakt</p>
            <h1 data-split className="display text-[clamp(56px,9vw,168px)]">
              Javite se.
            </h1>
            <p data-r className="mt-8 max-w-[44ch] text-lg leading-snug text-ink/80">
              Ukoliko ste zainteresovani da naše sokove imate u ponudi svog prodajnog ili ugostiteljskog objekta, pošaljite nam mail i naš komercijalista će Vas posjetiti.
            </p>
          </div>
          <div data-r className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-3 opacity-60">Posjetite nas</p>
              <address className="not-italic text-lg leading-snug">
                {company.address.map((a) => (
                  <span key={a} className="block">
                    {a}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <p className="eyebrow mb-3 opacity-60">Pozovite / pišite</p>
              <a href={company.phoneHref} className="block text-lg hover:text-brand">
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="block text-lg hover:text-brand">
                {company.email}
              </a>
            </div>
          </div>
          <div data-r className="mt-12">
            <ContactForm />
          </div>
        </div>
        <div className="relative hidden min-h-[60svh] overflow-hidden lg:block">
          <div data-par="1" className="absolute inset-[-10%]">
            <Image src="/nature/brda.webp" alt="Brda i voćnjaci" fill sizes="50vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/55 to-transparent p-10 text-paper">
            <p className="display-lc text-[clamp(28px,3vw,48px)]">Tarčin, Bosna i Hercegovina</p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
