"use client";

import Image from "next/image";
import Link from "next/link";
import { getCompany } from "@/data/catalog";
import { useLang } from "@/i18n/useLang";
import { Button } from "./Button";

/** Reference footer: one dark row (logo, links, white button), contact details on the thin line under it. */
export function SiteFooter() {
  const { lang, t, r } = useLang();
  const company = getCompany(lang);
  const nav = [
    [r.flavours, t("Okusi", "Flavours")],
    [r.products, t("Proizvodi", "Products")],
    [r.where, t("Gdje kupiti", "Where to buy")],
  ] as const;
  return (
    <footer className="bg-ink text-white">
      <div className="kp-container flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between md:py-14">
        <Link href={r.home} aria-label={t("Kuća prirode — početna", "Kuća prirode — home")} className="relative block h-[52px] w-[57px]">
          <Image src="/brand/logo.png" alt="Kuća prirode" fill sizes="57px" className="object-contain" />
        </Link>
        <nav aria-label={t("Podnožje", "Footer")}>
          <ul className="flex flex-wrap gap-x-12 gap-y-3 text-[14px]">
            {nav.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 transition-colors duration-300 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <Button href={r.contact} light>
            {t("Kontakt", "Contact")}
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
