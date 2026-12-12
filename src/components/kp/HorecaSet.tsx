import Image from "next/image";
import Link from "next/link";
import { STORY } from "@/motion/config";
import { Button } from "./Button";
import { RevealScope } from "./Reveal";

/** The four HoReCa Premium glass bottles, one link each. */
const SET = [
  { key: "aronija", name: "Aronija", href: "/proizvodi/horeca/aronija-borovnica-ribizla" },
  { key: "ananas", name: "Ananas", href: "/proizvodi/horeca/ananas" },
  { key: "jagoda", name: "Jagoda", href: "/proizvodi/horeca/jagoda" },
  { key: "visnja", name: "Višnja", href: "/proizvodi/horeca/visnja" },
] as const;

/**
 * Short follow-up to the flavour hero: the hero already presents each flavour,
 * so this section only places them together as one line, for hotels,
 * restaurants and cafés, with one link to the whole line.
 */
export function HorecaSet() {
  return (
    <section id="okusi" aria-labelledby="horeca-title" style={{ backgroundColor: STORY.bg[3] }}>
      <RevealScope className="kp-container grid items-center gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-6">
        <div data-reveal className="lg:col-span-5">
          <h2 id="horeca-title" className="kp-section-title">
            HoReCa Premium
          </h2>
          <p className="kp-body mt-4 max-w-[36ch] lg:mt-6">
            Cijeđeni sokovi u elegantnim staklenim flašicama od 200 ml, za hotele, restorane i kafiće. Pasterizovani, nefiltrirani, bez dodatog šećera i konzervansa.
          </p>
          <div className="mt-6 lg:mt-8">
            <Button href="/proizvodi/horeca">Pogledaj liniju</Button>
          </div>
        </div>
        <ul className="flex items-end justify-center gap-2 md:gap-4 lg:col-span-7">
          {SET.map((b) => (
            <li key={b.key} data-lift className="w-1/4 max-w-[180px]">
              <Link href={b.href} className="kp-press group flex flex-col items-center">
                <span className="kp-bottle-shadow relative block w-full" style={{ aspectRatio: "420 / 1040" }}>
                  <Image
                    src={`/kp/glass-${b.key}.webp`}
                    alt={`Kuća prirode Premium 200 ml — ${b.name}`}
                    fill
                    sizes="(max-width: 1023px) 25vw, 180px"
                    className="object-contain transition-transform duration-500 group-hover:-translate-y-1.5"
                  />
                </span>
                <span className="mt-3 text-[13px] font-semibold leading-none md:text-[15px]">{b.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </RevealScope>
    </section>
  );
}
