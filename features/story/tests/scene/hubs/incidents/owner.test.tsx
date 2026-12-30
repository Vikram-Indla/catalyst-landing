import { Owner } from "@/features/story/scene/hubs/incidents/owner";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.incidents.scene;

it("gives the incident one owner, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Owner words={words} />, [1, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
