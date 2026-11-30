import { Hero } from "@/components/kp/Hero";
import { FlavorStage } from "@/components/kp/FlavorStage";

/** Phase 2 prototype: hero + transition into the first flavour scenes. */
export default function Home() {
  return (
    <>
      <Hero />
      <FlavorStage />
      <section className="flex h-[60svh] items-center justify-center bg-white text-center text-ink/50">
        <p className="max-w-[40ch] px-6 text-sm">Prototip — sljedeće scene (Naranča, slovni stupci, set) slijede nakon odobrenja.</p>
      </section>
    </>
  );
}
