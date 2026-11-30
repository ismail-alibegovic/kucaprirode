import { Button } from "@/components/kp/Button";

export default function NotFound() {
  return (
    <section className="kp-container flex min-h-[80svh] flex-col items-start justify-end pb-20 pt-40">
      <p className="kp-name">404</p>
      <p className="kp-body mt-6 max-w-[34ch]">Ova stranica ne postoji ili je premještena.</p>
      <div className="mt-8">
        <Button href="/">Nazad na početnu</Button>
      </div>
    </section>
  );
}
