import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/products";
import { Button } from "./Button";

const NAV = [
  ["/#okusi", "Okusi"],
  ["/proizvodi", "Proizvodi"],
  ["/gdje-kupiti", "Gdje kupiti"],
] as const;

/** Reference footer: one dark row (logo, links, white button), contact details on the thin line under it. */
export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="kp-container flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between md:py-14">
        <Link href="/" aria-label="Kuća prirode — početna" className="relative block h-[52px] w-[57px]">
          <Image src="/brand/logo.png" alt="Kuća prirode" fill sizes="57px" className="object-contain" />
        </Link>
        <nav aria-label="Podnožje">
          <ul className="flex flex-wrap gap-x-12 gap-y-3 text-[14px]">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 transition-colors duration-300 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <Button href="/kontakt" light>
            Kontakt
          </Button>
        </div>
      </div>
      <div className="kp-container border-t border-white/15 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-[13px] leading-6 text-white/60">
        <p>
          © {new Date().getFullYear()} {company.name} · {company.address.slice(0, 2).join(", ")} ·{" "}
          <a className="hover:text-white" href={company.phoneHref}>
            {company.phone}
          </a>{" "}
          ·{" "}
          <a className="hover:text-white" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
