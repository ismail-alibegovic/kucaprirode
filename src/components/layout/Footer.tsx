import Link from "next/link";
import { company, lines } from "@/data/products";
import { getDictionary } from "@/i18n/dictionaries";

const t = getDictionary("bs");

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 px-gutter pb-10 pt-20 md:grid-cols-4 lg:pt-28">
        <div className="col-span-2">
          <p className="display-lc max-w-[12ch] text-[clamp(32px,4.4vw,64px)]">Prirodni sokovi iz srca Bosne.</p>
          <a
            href={`mailto:${company.email}`}
            className="mt-8 inline-block border-b border-paper/40 pb-1 text-lg transition-colors hover:border-gold hover:text-gold"
          >
            {company.email}
          </a>
        </div>
        <div>
          <p className="eyebrow mb-5 text-paper/50">{t.footer.lines}</p>
          <ul className="space-y-2">
            {lines.map((l) => (
              <li key={l.slug}>
                <Link className="transition-colors hover:text-gold" href={`/proizvodi/${l.slug}`}>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-8">
          <div>
            <p className="eyebrow mb-5 text-paper/50">{t.footer.visit}</p>
            <address className="not-italic leading-relaxed">
              {company.address.map((a) => (
                <span key={a} className="block">
                  {a}
                </span>
              ))}
            </address>
          </div>
          <div>
            <p className="eyebrow mb-5 text-paper/50">{t.footer.contact}</p>
            <a className="block hover:text-gold" href={company.phoneHref}>
              {company.phone}
            </a>
            <Link className="mt-2 block hover:text-gold" href="/kontakt">
              Poslovni upiti →
            </Link>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="display select-none whitespace-nowrap px-gutter text-center text-[15.2vw] leading-[0.8] text-paper"
      >
        Kuća prirode
      </p>

      <div className="flex flex-col gap-3 border-t border-paper/15 px-gutter py-6 text-xs text-paper/55 md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} Kuća prirode. {t.footer.rights}</span>
        <span>
          {t.footer.concept} · Pejzažne fotografije: Unsplash (D. Scicchitano, J. Hall, E. Couturier, W. Tresse)
        </span>
      </div>
    </footer>
  );
}
