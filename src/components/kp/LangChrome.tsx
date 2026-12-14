"use client";

import { useEffect } from "react";
import { useLang } from "@/i18n/useLang";

/** Keeps <html lang> in step with the page's language after client-side navigation. */
export function HtmlLang() {
  const { lang } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}

export function SkipLink() {
  const { t } = useLang();
  return (
    <a href="#sadrzaj" className="skip-link">
      {t("Preskoči na sadržaj", "Skip to content")}
    </a>
  );
}
