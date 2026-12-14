/**
 * Two languages: Bosnian at the root, English under /en. Line and product
 * slugs stay Bosnian in both; only the page segments are translated.
 */
export type Lang = "bs" | "en";

export function langOf(pathname: string | null | undefined): Lang {
  return pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "bs";
}

/** `t("Bosanski", "English")` for the given language. */
export function picker(lang: Lang) {
  return (bs: string, en: string) => (lang === "en" ? en : bs);
}

const SEGMENTS = [
  ["/proizvodi", "/en/products"],
  ["/gdje-kupiti", "/en/where-to-buy"],
  ["/kontakt", "/en/contact"],
] as const;

export function routes(lang: Lang) {
  const en = lang === "en";
  const products = en ? "/en/products" : "/proizvodi";
  return {
    home: en ? "/en" : "/",
    flavours: en ? "/en#okusi" : "/#okusi",
    products,
    where: en ? "/en/where-to-buy" : "/gdje-kupiti",
    contact: en ? "/en/contact" : "/kontakt",
    line: (line: string) => `${products}/${line}`,
    product: (line: string, product: string) => `${products}/${line}/${product}`,
  };
}

/** The same page in the other language, for the menu's language switch. */
export function switchPath(pathname: string, to: Lang): string {
  if (langOf(pathname) === to) return pathname;
  if (to === "en") {
    if (pathname === "/") return "/en";
    for (const [bs, en] of SEGMENTS) if (pathname === bs || pathname.startsWith(`${bs}/`)) return en + pathname.slice(bs.length);
    return "/en";
  }
  if (pathname === "/en") return "/";
  for (const [bs, en] of SEGMENTS) if (pathname === en || pathname.startsWith(`${en}/`)) return bs + pathname.slice(en.length);
  return "/";
}
