import { answers } from "@/features/sectors/logic/answers";
import { sectorSlugs } from "@/shared/functions/sectors/sectors";
import { messagesFor } from "@/shared/i18n/messages";

it.each(sectorSlugs)("answers every problem of %s, in both languages", (sector) => {
  for (const locale of ["en", "ar"] as const)
    expect(messagesFor(locale).sectors[sector].problems.items).toHaveLength(answers[sector].length);
  expect(answers[sector].every((parts) => parts.length > 0)).toBe(true);
});
