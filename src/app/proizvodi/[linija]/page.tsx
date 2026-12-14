import type { Metadata } from "next";
import { getLineIn, getLines } from "@/data/catalog";
import { LineView } from "@/views/LineView";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLines("bs").map((l) => ({ linija: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proizvodi/[linija]">): Promise<Metadata> {
  const { linija } = await params;
  const line = getLineIn(linija, "bs");
  return line ? { title: `${line.name} — ${line.short}`, description: line.intro, alternates: { languages: { en: `/en/products/${linija}` } } } : {};
}

export default async function LinePage({ params }: PageProps<"/proizvodi/[linija]">) {
  const { linija } = await params;
  return <LineView slug={linija} lang="bs" />;
}
