import type { Metadata } from "next";
import { getLines, getProductIn } from "@/data/catalog";
import { ProductView } from "@/views/ProductView";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLines("bs").flatMap((l) => l.products.map((p) => ({ linija: l.slug, proizvod: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/proizvodi/[linija]/[proizvod]">): Promise<Metadata> {
  const { linija, proizvod } = await params;
  const f = getProductIn(linija, proizvod, "bs");
  return f
    ? {
        title: `${f.product.name} · ${f.line.name}`,
        description: f.product.description,
        openGraph: { images: [f.product.image] },
        alternates: { languages: { en: `/en/products/${linija}/${proizvod}` } },
      }
    : {};
}

export default async function ProductPage({ params }: PageProps<"/proizvodi/[linija]/[proizvod]">) {
  const { linija, proizvod } = await params;
  return <ProductView lineSlug={linija} productSlug={proizvod} lang="bs" />;
}
