import { test as base } from "@playwright/test";

import type { Locale } from "../../shared/i18n/locale";
import { type Messages, messagesFor } from "../../shared/i18n/messages";

interface Landing {
  readonly locale: Locale;
  readonly words: Messages;
  readonly problems: string[];
  readonly goToTime: (t: number) => Promise<void>;
}

/** The page in the project's language, with every problem the browser reports kept in `problems`. */
export const test = base.extend<Landing>({
  locale: async ({}, give, { project }) => {
    await give(project.metadata.locale === "ar" ? "ar" : "en");
  },
  words: async ({ locale }, give) => {
    await give(messagesFor(locale));
  },
  problems: [
    async ({ page }, give) => {
      const found: string[] = [];
      page.on("pageerror", (error) => found.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") found.push(message.text());
      });
      await give(found);
    },
    { auto: true },
  ],
  goToTime: async ({ page }, give) => {
    await give(async (t) => {
      await page.locator("#story").evaluate((story, time) => {
        const room = story.clientHeight - window.innerHeight;
        const top = story.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (room * time) / 11, behavior: "instant" });
      }, t);
    });
  },
});

export { expect } from "@playwright/test";
