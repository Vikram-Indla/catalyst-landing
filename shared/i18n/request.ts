import { locale as rootLocale } from "next/root-params";
import { getRequestConfig } from "next-intl/server";

import { defaultLocale, isLocale } from "./locale";
import { messagesFor } from "./messages";

export default getRequestConfig(async () => {
  const asked = await rootLocale();
  const locale = isLocale(asked) ? asked : defaultLocale;
  return { locale, messages: messagesFor(locale) };
});
