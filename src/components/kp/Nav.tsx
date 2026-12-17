"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { useLang } from "@/i18n/useLang";
import { switchPath } from "@/i18n/lang";

/**
 * Reference navbar: absolutely positioned and transparent over the hero,
 * three text links left, logo right (desktop). Below 768 px a white bar with
 * logo + burger opening a full-screen white list (600 ms, ease).
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const { lang, t, r } = useLang();
  const links = [
    { href: r.flavours, label: t("Okusi", "Flavours") },
    { href: r.products, label: t("Proizvodi", "Products") },
    { href: r.where, label: t("Gdje kupiti", "Where to buy") },
    { href: r.contact, label: t("Kontakt", "Contact") },
  ];
  /** The same page in the other language. */
  const other = lang === "en" ? "bs" : "en";
  const switchHref = switchPath(pathname, other);
  const switchLabel = lang === "en" ? "BS" : "EN";
  const switchName = lang === "en" ? "Bosanski" : "English";
  const [prev, setPrev] = useState(pathname);
  if (prev !== pathname) {
    setPrev(pathname);
    setOpen(false);
  }
  /** Same-page jump to #okusi: land on the very start of the story, not mid-way. */
  const goTo = (href: string) => (e: React.MouseEvent) => {
    if (!href.includes("#") || pathname !== r.home) return;
    const el = document.querySelector(href.slice(href.indexOf("#")));
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (lenis) lenis.scrollTo(top, { duration: 1.2, force: true });
    else window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", href);
  };
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-white pt-[env(safe-area-inset-top)] md:bg-transparent">
      <div className="kp-container flex items-center justify-between py-3 md:py-6">
        <nav aria-label={t("Glavna navigacija", "Main navigation")} className="hidden items-center gap-[64px] md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={goTo(l.href)} className="text-[16px] leading-6 text-ink transition-colors duration-[400ms] hover:text-ink/60">
              {l.label}
            </Link>
          ))}
          <Link href={switchHref} hrefLang={other} lang={other} aria-label={switchName} className="-ml-6 text-[14px] font-semibold leading-6 tracking-[0.06em] text-ink/70 transition-colors duration-[400ms] hover:text-ink">
            {switchLabel}
          </Link>
        </nav>
        <Link href={r.home} aria-label={t("Kuća prirode — početna", "Kuća prirode — home")} className="relative block h-12 w-[53px] transition-transform duration-300 hover:scale-110 md:h-[62px] md:w-[68px]">
          <Image src="/brand/logo.png" alt="Kuća prirode" fill sizes="68px" priority className="object-contain" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="kp-menu"
          aria-label={open ? t("Zatvori meni", "Close menu") : t("Otvori meni", "Open menu")}
          className="kp-press -mr-2 flex h-11 items-center gap-3 px-2 text-[15px] md:hidden"
        >
          <span aria-hidden className={`transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}>{t("Zatvori", "Close")}</span>
          <span className="relative block h-3 w-6" aria-hidden>
            <span className={`absolute left-0 top-0 h-[2px] w-full bg-ink transition-transform duration-500 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-[2px] w-full bg-ink transition-transform duration-500 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      <div
        id="kp-menu"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-[72px] bottom-0 flex flex-col items-center gap-6 bg-white pt-16 pb-[env(safe-area-inset-bottom)] overscroll-contain transition-[opacity,transform] duration-[600ms] ease-[ease] md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        {links.map((l) => (
          <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1} onClick={(e) => { goTo(l.href)(e); setOpen(false); }} className="text-[32px] font-bold leading-[1.35]">
            {l.label}
          </Link>
        ))}
        <Link href={switchHref} hrefLang={other} lang={other} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="mt-6 text-[17px] font-semibold tracking-[0.06em] text-ink/70">
          {switchName}
        </Link>
      </div>
    </header>
  );
}
