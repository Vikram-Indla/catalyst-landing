import { workTypes } from "@/features/coverage/logic/work-types";
import { locales } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

it("has one icon of its own for every kind of work item", () => {
  for (const locale of locales)
    expect(messagesFor(locale).coverage.types).toHaveLength(workTypes.length);
  expect(new Set(workTypes.map(({ icon }) => icon)).size).toBe(workTypes.length);
});
