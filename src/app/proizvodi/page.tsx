import type { Metadata } from "next";
import { lines } from "@/data/products";
import { RevealScope } from "@/components/kp/Reveal";
import { LineCard } from "@/components/kp/LineCard";

export const metadata: Metadata = {
  title: "Proizvodi",
  description: "Asortiman Kuće prirode: Premium, Car prirode, Domaće, HoReCa Premium, PET Premium, ADDA voćni sirupi, Detox i ledeni čajevi.",
};

export default function ProductsPage() {
  return (
    <RevealScope>
      <section className="kp-container pb-10 pt-32 md:pb-14 md:pt-44">
        <div data-reveal>
          <h1 className="kp-page-title">Proizvodi</h1>
          <p className="kp-body mt-5 max-w-[54ch]">Osam linija prirodnih sokova, sirupa i ledenih čajeva iz Tarčina — u staklu, PET ambalaži i pakovanjima za ugostiteljstvo.</p>
        </div>
      </section>
      <section className="kp-container pb-24 md:pb-32">
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
          {lines.map((l) => (
            <li key={l.slug}>
              <LineCard line={l} />
            </li>
          ))}
        </ul>
      </section>
    </RevealScope>
  );
}
