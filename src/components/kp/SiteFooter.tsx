import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/products";
import { Button } from "./Button";

const NAV = [
  ["/#okusi", "Okusi"],
  ["/proizvodi", "Proizvodi"],
  ["/gdje-kupiti", "Gdje kupiti"],
  ["/kontakt", "Kontakt"],
] as const;

/** Footer: brand, navigation and contact details in one place — the same on every page. */
export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="kp-container grid gap-12 pt-16 pb-[calc(4rem+env(safe-area-inset-bottom))] md:grid-cols-12 md:pt-20 md:pb-[calc(5rem+env(safe-area-inset-bottom))]">
        <div className="md:col-span-4">
          <Link href="/" aria-label="Kuća prirode — početna" className="relative block h-[62px] w-[68px]">
            <Image src="/brand/logo.png" alt="Kuća prirode" fill sizes="68px" className="object-contain" />
          </Link>
          <p className="mt-6 max-w-[28ch] text-[17px] leading-[26px] text-white/80">Hladno cijeđeni sokovi od zrelog voća iz Bosne i Hercegovine.</p>
        </div>
        <nav aria-label="Podnožje" className="md:col-span-3">
          <p className="text-[15px] font-bold text-white">Stranice</p>
          <ul className="mt-4 space-y-3">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/80 transition-colors duration-300 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-5">
          <p className="text-[15px] font-bold text-white">Kontakt</p>
          <address className="mt-4 not-italic leading-[26px] text-white/80">
            {company.address.map((a) => (
              <span key={a} className="block">
                {a}
              </span>
            ))}
            <a className="mt-3 block hover:text-white" href={company.phoneHref}>
              {company.phone}
            </a>
            <a className="block hover:text-white" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </address>
          <div className="mt-6">
            <Button href="/kontakt" light>
              Pošaljite upit
            </Button>
          </div>
        </div>
      </div>
      <div className="kp-container border-t border-white/20 py-6 text-sm text-white/70">
        <p>© {new Date().getFullYear()} Kuća prirode</p>
      </div>
    </footer>
  );
}
