import type { Metadata } from "next";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Kuća prirode: Korča 2, 71244 Tarčin-Hadžići, Bosnia and Herzegovina. Phone +387 61 962 961.",
  alternates: { languages: { bs: "/kontakt" } },
};

export default function ContactPageEn() {
  return <ContactView lang="en" />;
}
