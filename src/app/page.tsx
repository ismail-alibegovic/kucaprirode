import { FlavourHero } from "@/components/kp/flavour-hero/FlavourHero";
import { HorecaSet } from "@/components/kp/HorecaSet";
import { Gallery, NoAdditives, OnlyFruit, WhereCta } from "@/components/kp/HomeSections";

/** Homepage in the reference's section order. */
export default function Home() {
  return (
    <>
      <FlavourHero />
      <HorecaSet />
      <Gallery />
      <NoAdditives />
      <OnlyFruit />
      <WhereCta />
    </>
  );
}
