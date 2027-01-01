import { formatNumber } from "@catalyst/design-system";

import { figuresIn } from "@/shared/functions/figures/figures";
import type { Locale } from "@/shared/i18n/locale";

import type { Plan } from "../plans";
import { pricing } from "../plans";

/** A plan's price as the page shows it: "SAR 49", or the plan's own words where it has no fixed price. */
export function priceText({ price }: Plan, locale: Locale): string {
  if (price.kind === "custom") return price.label[locale];
  const amount = figuresIn(locale, formatNumber(price.amount));
  return locale === "ar" ? `${amount} ${pricing.currency.ar}` : `${pricing.currency.en} ${amount}`;
}

/** The line under a plan's price: what one amount buys, or how a plan without one is priced. */
export function priceNote({ price }: Plan, locale: Locale): string {
  return price.kind === "custom" ? price.note[locale] : pricing.period[locale];
}
