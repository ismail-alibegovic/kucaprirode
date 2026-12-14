import type { Metadata } from "next";
import { WhereView } from "@/views/WhereView";

export const metadata: Metadata = {
  title: "Gdje kupiti",
  description: "Sokovi Kuće prirode dostupni su u velikom broju tržnih lanaca i apoteka širom Bosne i Hercegovine, te u ugostiteljskim objektima.",
  alternates: { languages: { en: "/en/where-to-buy" } },
};

export default function WherePage() {
  return <WhereView lang="bs" />;
}
