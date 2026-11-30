import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-end px-gutter pb-20 pt-40">
      <p className="condensed text-[clamp(120px,24vw,400px)] leading-none text-brand">404</p>
      <h1 className="display-lc mt-4 text-[clamp(32px,4vw,64px)]">Ova stranica je iscijeđena.</h1>
      <Link href="/" className="mt-8 rounded-full bg-ink px-8 py-4 font-semibold text-paper hover:bg-brand">
        Nazad na početnu
      </Link>
    </section>
  );
}
