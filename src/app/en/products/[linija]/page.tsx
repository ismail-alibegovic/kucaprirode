import type { Metadata } from "next";
import { getLineIn, getLines } from "@/data/catalog";
import { LineView } from "@/views/LineView";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLines("en").map((l) => ({ linija: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/products/[linija]">): Promise<Metadata> {
  const { linija } = await params;
  const line = getLineIn(linija, "en");
  return line ? { title: `${line.name} — ${line.short}`, description: line.intro, alternates: { languages: { bs: `/proizvodi/${linija}` } } } : {};
}

export default async function LinePageEn({ params }: PageProps<"/en/products/[linija]">) {
  const { linija } = await params;
  return <LineView slug={linija} lang="en" />;
}
