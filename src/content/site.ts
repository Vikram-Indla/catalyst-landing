/**
 * Site-wide settings. Edit here; nothing else needs to change.
 */
export const site = {
  /** Product name. A proper noun: the same in every language. */
  name: "Catalyst",
  /**
   * Where the "Sign in" link goes: the address of the Catalyst web app's sign-in page.
   * PLACEHOLDER: set this to the real address before going live.
   */
  signInUrl: process.env.NEXT_PUBLIC_SIGN_IN_URL ?? "/sign-in",
  /** The address the site is served from, used for page metadata. PLACEHOLDER. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3400",
  /** Year shown in the footer. */
  year: 2026,
} as const;

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const directionOf = (locale: Locale): "ltr" | "rtl" => (locale === "ar" ? "rtl" : "ltr");
