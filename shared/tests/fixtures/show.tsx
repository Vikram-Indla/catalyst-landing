import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

import type { Locale } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

/** Renders a part of the page with the words of one language around it. */
export function show(part: ReactNode, locale: Locale = "en") {
  return render(part, {
    wrapper: ({ children }) => (
      <NextIntlClientProvider locale={locale} messages={messagesFor(locale)} timeZone="UTC">
        {children}
      </NextIntlClientProvider>
    ),
  });
}

/** Makes `matchMedia` answer yes to the queries that contain `part`, and hands out what tells the page of a change. */
export function matchOnly(part: string) {
  const listeners = new Set<() => void>();
  const before = Object.getOwnPropertyDescriptor(window, "matchMedia");
  const isAsked = { now: true };
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (media: string) => ({
      media,
      matches: isAsked.now && media.includes(part),
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    }),
  });
  return {
    listeners,
    turnOff: () => {
      isAsked.now = false;
      for (const listener of listeners) listener();
    },
    restore: () => {
      Object.defineProperty(window, "matchMedia", before ?? {});
    },
  };
}
