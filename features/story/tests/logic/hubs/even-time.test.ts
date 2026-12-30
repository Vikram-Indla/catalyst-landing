import { evenTime } from "@/features/story/logic/hubs/even-time";
import { hubSlugs } from "@/shared/functions/hubs/hubs";
import { locales } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

it("has one step and one mark for each part of every hub's story, in both languages", () => {
  for (const locale of locales)
    for (const slug of hubSlugs) {
      const { steps, marks, inside } = messagesFor(locale).hubs[slug];
      expect(steps).toHaveLength(evenTime.length);
      expect(new Set(marks).size).toBe(evenTime.length);
      expect(inside.points).toHaveLength(6);
    }
});
