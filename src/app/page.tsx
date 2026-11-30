import { Preloader } from "@/components/layout/Preloader";
import { Hero } from "@/components/home/Hero";
import { FlavorScene } from "@/components/home/FlavorScene";
import { Collection } from "@/components/home/Collection";
import { Story } from "@/components/home/Story";
import { WhereToBuy } from "@/components/home/WhereToBuy";
import { Finale } from "@/components/home/Finale";

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <FlavorScene />
      <Collection />
      <Story />
      <WhereToBuy />
      <Finale />
    </>
  );
}
