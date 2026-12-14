"use client";

import { Button } from "@/components/kp/Button";
import { useLang } from "@/i18n/useLang";

export default function NotFound() {
  const { t, r } = useLang();
  return (
    <section className="kp-container flex min-h-[80svh] flex-col items-start justify-end pb-20 pt-40">
      <p className="kp-name">404</p>
      <p className="kp-body mt-6 max-w-[34ch]">{t("Ova stranica ne postoji ili je premještena.", "This page does not exist or has moved.")}</p>
      <div className="mt-8">
        <Button href={r.home}>{t("Nazad na početnu", "Back to the home page")}</Button>
      </div>
    </section>
  );
}
