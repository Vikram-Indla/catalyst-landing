import { Month } from "@/features/story/scene/hubs/releases/month";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.releases.scene;

it("shows the days that are frozen, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Month words={words} />, [1, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
