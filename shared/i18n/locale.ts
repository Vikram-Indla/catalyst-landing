/** The locales that ship. */
export const locales = ["en", "ar"] as const;

/** A shipped locale. */
export type Locale = (typeof locales)[number];

/** The locale of a page whose address names none. */
export const defaultLocale: Locale = "en";

/** The reading direction of a locale. */
export function directionOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Narrows an unknown value to a shipped locale. */
export function isLocale(value: unknown): value is Locale {
  return locales.some((locale) => locale === value);
}
