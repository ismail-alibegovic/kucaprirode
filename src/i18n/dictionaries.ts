import type { Locale } from "./config";

const bs = {
  nav: {
    products: "Proizvodi",
    flavors: "Okusi",
    story: "Od prirode",
    where: "Gdje kupiti",
    contact: "Kontakt",
    home: "Početna",
    menu: "Meni",
    close: "Zatvori",
  },
  hero: {
    title: ["Priroda", "u svakoj", "kapi."],
    lead: "Hladno cijeđeni sokovi od zrelog voća sa područja Bosne i Hercegovine.",
    primary: "Istraži proizvode",
    secondary: "Gdje kupiti",
    scroll: "Skrolaj",
  },
  flavors: {
    eyebrow: "Premium · hladno cijeđeni",
    composition: "Sastav",
    open: "Pogledaj sok",
  },
  collection: {
    eyebrow: "Asortiman",
    title: "Osam linija. Jedna kuća.",
    open: "Otvori liniju",
    products: "proizvoda",
  },
  story: {
    eyebrow: "Od prirode do flaše",
    title: ["Od prirode.", "Bez prečica."],
  },
  where: {
    eyebrow: "Gdje kupiti",
    title: "Na policama širom BiH.",
  },
  finale: {
    title: ["Probaj", "prirodu."],
    cta: "Svi proizvodi",
  },
  product: {
    composition: "Sastav",
    packaging: "Pakovanje",
    transport: "Transportno pakovanje",
    price: "Cijena",
    volume: "Zapremina",
    related: "Iz iste linije",
    back: "Nazad na liniju",
    buy: "Gdje kupiti",
    inquiry: "Upit za distribuciju",
  },
  footer: {
    visit: "Posjetite nas",
    contact: "Kontakt",
    lines: "Linije",
    rights: "Sva prava zadržana.",
    concept: "Koncept redizajna",
  },
};

export type Dictionary = typeof bs;

/** English and Slovenian are prepared for translation; only UI chrome is filled. */
const en: Dictionary = {
  ...bs,
  nav: {
    products: "Products",
    flavors: "Flavours",
    story: "From nature",
    where: "Where to buy",
    contact: "Contact",
    home: "Home",
    menu: "Menu",
    close: "Close",
  },
  hero: { ...bs.hero, title: ["Nature", "in every", "drop."], primary: "Explore products", secondary: "Where to buy", scroll: "Scroll" },
};

const sl: Dictionary = {
  ...bs,
  nav: {
    products: "Izdelki",
    flavors: "Okusi",
    story: "Iz narave",
    where: "Kje kupiti",
    contact: "Kontakt",
    home: "Domov",
    menu: "Meni",
    close: "Zapri",
  },
  hero: { ...bs.hero, title: ["Narava", "v vsaki", "kapljici."], primary: "Razišči izdelke", secondary: "Kje kupiti", scroll: "Drsi" },
};

const dictionaries: Record<Locale, Dictionary> = { bs, en, sl };

export function getDictionary(locale: Locale = "bs"): Dictionary {
  return dictionaries[locale] ?? bs;
}
