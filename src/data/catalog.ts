import type { Lang } from "@/i18n/lang";
import { company, lines, type Line, type Product } from "./products";
import { catalogEn } from "./catalog.en";
import { detoxPrograms, detoxProgramsEn } from "./detoxPrograms";

/** English string for a Bosnian catalogue string; falls back to the original. */
const en = (s: string) => catalogEn[s] ?? s;
const enOpt = (s?: string) => (s === undefined ? s : en(s));

function productEn(p: Product): Product {
  return {
    ...p,
    name: en(p.name),
    kind: enOpt(p.kind),
    description: en(p.description),
    composition: p.composition.map(en),
    without: enOpt(p.without),
    packaging: enOpt(p.packaging),
    transport: enOpt(p.transport),
    price: p.price?.replace(",", "."),
  };
}

function lineEn(l: Line): Line {
  return {
    ...l,
    name: en(l.name),
    short: en(l.short),
    tagline: en(l.tagline),
    intro: en(l.intro),
    availability: en(l.availability),
    products: l.products.map(productEn),
  };
}

const linesEn = lines.map(lineEn);

export function getLines(lang: Lang): Line[] {
  return lang === "en" ? linesEn : lines;
}

export function getLineIn(slug: string, lang: Lang) {
  return getLines(lang).find((l) => l.slug === slug);
}

export function getProductIn(lineSlug: string, productSlug: string, lang: Lang) {
  const line = getLineIn(lineSlug, lang);
  const product = line?.products.find((p) => p.slug === productSlug);
  return line && product ? { line, product } : undefined;
}

const MARKETS_EN = ["Bosnia and Herzegovina", "Serbia", "Croatia", "Slovenia", "Sweden", "Switzerland", "Qatar", "United Arab Emirates"];

export function getCompany(lang: Lang) {
  if (lang === "bs") return company;
  return { ...company, address: [company.address[0], company.address[1], "Bosnia and Herzegovina"], markets: MARKETS_EN };
}

export function getDetoxPrograms(lang: Lang) {
  return lang === "en" ? detoxProgramsEn : detoxPrograms;
}
