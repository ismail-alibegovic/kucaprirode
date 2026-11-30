/**
 * Locale architecture. Bosnian is the primary (root-level) locale.
 * English and Slovenian share the same dictionary shape; when a route
 * segment `/[lang]` is introduced, pass the segment to `getDictionary`.
 */
export const locales = ["bs", "en", "sl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bs";

export const localeLabels: Record<Locale, string> = {
  bs: "BS",
  en: "EN",
  sl: "SL",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
