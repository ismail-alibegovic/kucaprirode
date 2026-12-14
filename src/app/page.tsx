import { Hero } from "@/components/kp/Hero";
import { Story } from "@/components/kp/Story";
import { Wordmark } from "@/components/kp/Wordmark";
import { Gallery, NoAdditives, OnlyFruit, WhereCta } from "@/components/kp/HomeSections";

/** Homepage in the reference's section order. */
export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Wordmark />
      <Gallery />
      <NoAdditives />
      <OnlyFruit />
      <WhereCta />
    </>
  );
}
