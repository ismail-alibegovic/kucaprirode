import type { Metadata } from "next";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte Kuću prirode — Korča 2, 71244 Tarčin-Hadžići, Bosna i Hercegovina. Tel. +387 61 962 961.",
  alternates: { languages: { en: "/en/contact" } },
};

export default function ContactPage() {
  return <ContactView lang="bs" />;
}
