import { Clock } from "@/features/story/scene/hubs/incidents/clock";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.incidents.scene;

it("starts the clock with both targets, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Clock words={words} />, [3, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
