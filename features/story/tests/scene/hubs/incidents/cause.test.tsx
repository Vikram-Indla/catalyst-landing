import { Cause } from "@/features/story/scene/hubs/incidents/cause";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.incidents.scene;

it("lays the night on one line, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Cause words={words} />, [2, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
