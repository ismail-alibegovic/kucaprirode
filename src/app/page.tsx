import { FlavourHero } from "@/components/kp/flavour-hero/FlavourHero";
import { Story } from "@/components/kp/Story";
import { Gallery, NoAdditives, OnlyFruit, WhereCta } from "@/components/kp/HomeSections";

/** Homepage in the reference's section order. */
export default function Home() {
  return (
    <>
      <FlavourHero />
      <Story />
      <Gallery />
      <NoAdditives />
      <OnlyFruit />
      <WhereCta />
    </>
  );
}
