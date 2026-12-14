import type { Metadata } from "next";
import { ProductsView } from "@/views/ProductsView";

export const metadata: Metadata = {
  title: "Products",
  description: "The Kuća prirode range: Premium, Car prirode, Domaće, HoReCa Premium, PET Premium, ADDA fruit syrups, Detox and iced teas.",
  alternates: { languages: { bs: "/proizvodi" } },
};

export default function ProductsPageEn() {
  return <ProductsView lang="en" />;
}
