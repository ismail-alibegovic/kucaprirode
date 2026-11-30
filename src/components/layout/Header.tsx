"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { lines, company } from "@/data/products";
import { getDictionary } from "@/i18n/dictionaries";
import { localeLabels, locales } from "@/i18n/config";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";

const t = getDictionary("bs");

const primary = [
  { href: "/", label: t.nav.home },
  { href: "/proizvodi", label: t.nav.products },
  { href: "/#okusi", label: t.nav.flavors },
  { href: "/#od-prirode", label: t.nav.story },
  { href: "/gdje-kupiti", label: t.nav.where },
  { href: "/kontakt", label: t.nav.contact },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const pathname = usePathname();
  const lenis = useLenis();
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  // Hide on scroll down, reveal on scroll up.
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (!bar.current) return;
        const hide = self.direction === 1 && self.scroll() > 160;
        gsap.to(bar.current, { yPercent: hide ? -130 : 0, duration: 0.6, ease: "power3.out", overwrite: true });
      },
    });
    return () => st.kill();
  });

  // Overlay timeline
  useGSAP(
    () => {
      const el = overlay.current;
      if (!el) return;
      gsap.set(el, { autoAlpha: 0 });
      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { autoAlpha: 1 })
        .fromTo(el, { clipPath: "circle(0% at calc(100% - 64px) 40px)" }, { clipPath: "circle(150% at calc(100% - 64px) 40px)", duration: 1, ease: "power4.inOut" })
        .from(el.querySelectorAll("[data-menu-link]"), { yPercent: 110, rotate: 4, stagger: 0.06, duration: 0.9, ease: "expo.out" }, 0.45)
        .from(el.querySelectorAll("[data-menu-fade]"), { autoAlpha: 0, y: 20, stagger: 0.04, duration: 0.7 }, 0.65);
    },
    { scope: overlay },
  );

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      lenis?.stop();
      tl.current.timeScale(1).play();
    } else {
      lenis?.start();
      tl.current.timeScale(1.6).reverse();
    }
  }, [open, lenis]);


  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header ref={bar} className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-gutter pt-4 md:pt-5">
        <Link href="/" aria-label="Kuća prirode — početna" className="group flex items-center gap-3">
          <span className="relative block h-12 w-12 transition-transform duration-500 group-hover:-rotate-6 md:h-14 md:w-14">
            <Image src="/brand/logo.png" alt="" fill sizes="56px" className="object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,.18)]" priority />
          </span>
        </Link>
        <nav aria-label="Glavna navigacija" className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full bg-paper/80 p-1 backdrop-blur-md md:flex">
            {[
              { href: "/proizvodi", label: t.nav.products },
              { href: "/gdje-kupiti", label: t.nav.where },
              { href: "/kontakt", label: t.nav.contact },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors hover:bg-ink hover:text-paper ${
                  pathname.startsWith(l.href) ? "bg-ink text-paper" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="relative z-[60] flex h-12 items-center gap-3 rounded-full bg-ink pl-5 pr-4 text-[14px] font-semibold text-paper"
          >
            <span>{open ? t.nav.close : t.nav.menu}</span>
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-500 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-[2px] w-full bg-current transition-transform duration-500 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="site-menu"
        ref={overlay}
        role="dialog"
        aria-modal="true"
        aria-label="Meni"
        aria-hidden={!open}
        className="invisible fixed inset-0 z-[55] overflow-y-auto bg-brand text-paper"
      >
        <div className="grid min-h-full grid-cols-1 gap-10 px-gutter pb-10 pt-28 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {primary.map((l, i) => (
              <li key={l.href} className="line-mask">
                <Link
                  data-menu-link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="group flex items-baseline gap-4 py-1"
                >
                  <span className="condensed w-8 text-lg opacity-60">0{i + 1}</span>
                  <span className="display text-[clamp(40px,7.4vw,112px)] transition-[letter-spacing,color] duration-500 group-hover:text-gold">
                    {l.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-end gap-10 lg:col-span-5">
            <div data-menu-fade>
              <p className="eyebrow mb-4 opacity-70">Linije</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-lg">
                {lines.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/proizvodi/${l.slug}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="hover:text-gold">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div data-menu-fade className="grid grid-cols-2 gap-6 text-sm">
              <address className="not-italic opacity-80">
                {company.address.map((a) => (
                  <span key={a} className="block">
                    {a}
                  </span>
                ))}
              </address>
              <div className="flex flex-col">
                <a href={company.phoneHref} tabIndex={open ? 0 : -1} className="hover:text-gold">
                  {company.phone}
                </a>
                <a href={`mailto:${company.email}`} tabIndex={open ? 0 : -1} className="hover:text-gold">
                  {company.email}
                </a>
              </div>
            </div>
            <div data-menu-fade className="flex gap-2" aria-label="Jezik">
              {locales.map((l) => (
                <span
                  key={l}
                  className={`rounded-full border border-paper/40 px-3 py-1 text-xs font-semibold ${l === "bs" ? "bg-paper text-brand" : "opacity-60"}`}
                  title={l === "bs" ? "Bosanski" : "Prijevod u pripremi"}
                >
                  {localeLabels[l]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
