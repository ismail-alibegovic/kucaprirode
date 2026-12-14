import type { Metadata } from "next";
import { ProductsView } from "@/views/ProductsView";

export const metadata: Metadata = {
  title: "Proizvodi",
  description: "Asortiman Kuće prirode: Premium, Car prirode, Domaće, HoReCa Premium, PET Premium, ADDA voćni sirupi, Detox i ledeni čajevi.",
  alternates: { languages: { en: "/en/products" } },
};

export default function ProductsPage() {
  return <ProductsView lang="bs" />;
}
