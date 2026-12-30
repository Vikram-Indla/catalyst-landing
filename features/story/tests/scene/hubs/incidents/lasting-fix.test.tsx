import { LastingFix } from "@/features/story/scene/hubs/incidents/lasting-fix";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.incidents.scene;

it("shows the months after the fix, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<LastingFix words={words} />, [3, 5.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
