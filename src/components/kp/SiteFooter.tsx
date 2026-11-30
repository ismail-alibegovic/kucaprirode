import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/products";
import { Button } from "./Button";

/** Reference footer: black, logo left, three links centred, white button right, single rule + credits. */
export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="kp-container flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="Kuća prirode — početna" className="relative block h-[62px] w-[68px]">
          <Image src="/brand/logo.png" alt="Kuća prirode" fill sizes="68px" className="object-contain" />
        </Link>
        <nav aria-label="Podnožje" className="flex flex-col gap-4 md:flex-row md:gap-16">
          {[
            ["/#okusi", "Okusi"],
            ["/proizvodi", "Proizvodi"],
            ["/gdje-kupiti", "Gdje kupiti"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="text-white/80 transition-colors duration-300 hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <Button href="/kontakt" light>
          Kontakt
        </Button>
      </div>
      <div className="kp-container border-t border-white/20 py-8 text-sm text-white/60">
        <p>
          © {new Date().getFullYear()} Kuća prirode · {company.address.slice(0, 2).join(", ")} ·{" "}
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
