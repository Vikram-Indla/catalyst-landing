import { hubs } from "@/features/coverage/logic/hubs";
import { locales } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

it("has one icon of its own for every hub", () => {
  for (const locale of locales)
    expect(messagesFor(locale).coverage.daily).toHaveLength(hubs.length);
  expect(new Set(hubs.map(({ icon }) => icon)).size).toBe(hubs.length);
});
