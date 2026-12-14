import type { Metadata } from "next";
import { WhereView } from "@/views/WhereView";

export const metadata: Metadata = {
  title: "Where to buy",
  description: "Kuća prirode juices are sold in many supermarket chains and pharmacies across Bosnia and Herzegovina, and in hotels, restaurants and cafés.",
  alternates: { languages: { bs: "/gdje-kupiti" } },
};

export default function WherePageEn() {
  return <WhereView lang="en" />;
}
