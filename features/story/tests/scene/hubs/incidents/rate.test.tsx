import { Rate } from "@/features/story/scene/hubs/incidents/rate";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.incidents.scene;

it("draws the payments that stop and come back, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Rate words={words} />, [2.5, 0.5]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
