import { test as base } from "@playwright/test";

import type { Locale } from "../../shared/i18n/locale";
import { type Messages, messagesFor } from "../../shared/i18n/messages";

interface Landing {
  readonly locale: Locale;
  readonly words: Messages;
  readonly problems: string[];
  readonly goToStep: (step: number) => Promise<void>;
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
  goToStep: async ({ page, words }, give) => {
    const { length } = words.story.steps;
    await give(async (step) => {
      await page.locator("#story").evaluate(
        async (story, share) => {
          const room = story.clientHeight - window.innerHeight;
          const top = story.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top + room * share, behavior: "instant" });
          for (let frame = 0; frame < 2; frame += 1)
            await new Promise((drawn) => requestAnimationFrame(drawn));
        },
        (step + 0.6) / length,
      );
    });
  },
});

export { expect } from "@playwright/test";
