import type { Metadata } from "next";
import { WhereToBuy } from "@/components/home/WhereToBuy";

export const metadata: Metadata = {
  title: "Gdje kupiti",
  description: "Sokovi Kuće prirode dostupni su u velikom broju tržnih lanaca i apotekama širom Bosne i Hercegovine, te u ugostiteljskim objektima.",
};

export default function WherePage() {
  return <WhereToBuy standalone />;
}
