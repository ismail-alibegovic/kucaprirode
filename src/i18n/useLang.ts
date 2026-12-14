"use client";

import { usePathname } from "next/navigation";
import { langOf, picker, routes } from "./lang";

/** Language of the current page (from its path), with the text picker and the routes for it. */
export function useLang() {
  const lang = langOf(usePathname());
  return { lang, t: picker(lang), r: routes(lang) };
}
